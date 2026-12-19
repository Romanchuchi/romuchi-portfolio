resource "aws_dynamodb_table" "visitor_counter" {
  name           = "${var.project_name}-visits"
  billing_mode   = "PROVISIONED"
  read_capacity  = 1
  write_capacity = 1
  hash_key       = "id"

  attribute {
    name = "id"
    type = "S"
  }
}

resource "aws_cloudwatch_log_group" "visitor_counter" {
  name              = "/aws/lambda/${var.project_name}-visitor-counter"
  retention_in_days = 7
}

data "aws_iam_policy_document" "lambda_assume_role" {
  statement {
    effect  = "Allow"
    actions = ["sts:AssumeRole"]

    principals {
      type        = "Service"
      identifiers = ["lambda.amazonaws.com"]
    }
  }
}

resource "aws_iam_role" "visitor_counter_lambda" {
  name               = "${var.project_name}-visitor-counter-role"
  assume_role_policy = data.aws_iam_policy_document.lambda_assume_role.json
}

data "aws_iam_policy_document" "visitor_counter_lambda" {
  statement {
    sid    = "DynamoDBVisitorCounterAccess"
    effect = "Allow"
    actions = [
      "dynamodb:GetItem",
      "dynamodb:UpdateItem",
    ]
    resources = [aws_dynamodb_table.visitor_counter.arn]
  }

  statement {
    sid    = "CloudWatchLogsAccess"
    effect = "Allow"
    actions = [
      "logs:CreateLogStream",
      "logs:PutLogEvents",
    ]
    resources = ["${aws_cloudwatch_log_group.visitor_counter.arn}:*"]
  }
}

resource "aws_iam_role_policy" "visitor_counter_lambda" {
  name   = "${var.project_name}-visitor-counter-policy"
  role   = aws_iam_role.visitor_counter_lambda.id
  policy = data.aws_iam_policy_document.visitor_counter_lambda.json
}

resource "aws_lambda_function" "visitor_counter" {
  function_name    = "${var.project_name}-visitor-counter"
  role             = aws_iam_role.visitor_counter_lambda.arn
  runtime          = "python3.12"
  architectures    = ["arm64"]
  handler          = "visitor_counter.handler"
  filename         = "${path.module}/lambda/visitor_counter.zip"
  source_code_hash = filebase64sha256("${path.module}/lambda/visitor_counter.zip")
  timeout          = 5
  memory_size      = 128

  environment {
    variables = {
      TABLE_NAME = aws_dynamodb_table.visitor_counter.name
      COUNTER_ID = "portfolio-visits"
    }
  }

  depends_on = [
    aws_cloudwatch_log_group.visitor_counter,
    aws_iam_role_policy.visitor_counter_lambda,
  ]
}

resource "aws_lambda_function_url" "visitor_counter" {
  function_name      = aws_lambda_function.visitor_counter.function_name
  authorization_type = "NONE"

  cors {
    allow_methods = ["GET", "POST"]
    allow_origins = var.domain_name != "" ? [
      "https://${var.domain_name}",
      "https://www.${var.domain_name}",
    ] : ["*"]
    allow_headers = ["content-type", "accept"]
    max_age       = 86400
  }
}

resource "aws_lambda_permission" "visitor_counter_public_invoke" {
  statement_id  = "FunctionURLAllowPublicInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.visitor_counter.function_name
  principal     = "*"
}
