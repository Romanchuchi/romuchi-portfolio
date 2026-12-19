locals {
  custom_aliases = var.attach_custom_domain && var.domain_name != "" ? concat(
    [var.domain_name],
    var.include_www ? ["www.${var.domain_name}"] : []
  ) : []
}

resource "aws_cloudfront_origin_access_control" "site" {
  name                              = "${var.project_name}-oac"
  description                       = "OAC for ${var.project_name} S3 bucket"
  origin_access_control_origin_type = "s3"
  signing_behavior                  = "always"
  signing_protocol                  = "sigv4"
}

resource "aws_cloudfront_distribution" "site" {
  enabled             = true
  is_ipv6_enabled     = true
  comment             = "${var.project_name} static portfolio"
  default_root_object = "index.html"
  price_class         = "PriceClass_100"
  aliases             = local.custom_aliases

  origin {
    domain_name              = aws_s3_bucket.site.bucket_regional_domain_name
    origin_id                = "s3-site"
    origin_access_control_id = aws_cloudfront_origin_access_control.site.id
  }

  origin {
    domain_name = trimsuffix(trimprefix(aws_lambda_function_url.visitor_counter.function_url, "https://"), "/")
    origin_id   = "lambda-visitor-counter"

    custom_origin_config {
      http_port              = 80
      https_port             = 443
      origin_protocol_policy = "https-only"
      origin_ssl_protocols   = ["TLSv1.2"]
    }
  }

  default_cache_behavior {
    allowed_methods        = ["GET", "HEAD", "OPTIONS"]
    cached_methods         = ["GET", "HEAD"]
    target_origin_id       = "s3-site"
    viewer_protocol_policy = "redirect-to-https"
    compress               = true

    # AWS Managed CachingOptimized policy
    cache_policy_id = "658327ea-f89d-4fab-a63d-7e88639e58f6"
  }

  ordered_cache_behavior {
    path_pattern           = "/api/visits"
    allowed_methods        = ["DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT"]
    cached_methods         = ["GET", "HEAD"]
    target_origin_id       = "lambda-visitor-counter"
    viewer_protocol_policy = "redirect-to-https"
    compress               = true

    # AWS Managed CachingDisabled policy (no caching, does not forward Host header)
    cache_policy_id = "4135ea2d-6df8-44a3-9df3-4b5a84be39ad"
  }

  custom_error_response {
    error_code         = 403
    response_code      = 404
    response_page_path = "/404.html"
  }

  custom_error_response {
    error_code         = 404
    response_code      = 404
    response_page_path = "/404.html"
  }

  restrictions {
    geo_restriction {
      restriction_type = "none"
    }
  }

  viewer_certificate {
    cloudfront_default_certificate = length(local.custom_aliases) == 0 ? true : null
    acm_certificate_arn            = length(local.custom_aliases) > 0 ? aws_acm_certificate.site[0].arn : null
    ssl_support_method             = length(local.custom_aliases) > 0 ? "sni-only" : null
    minimum_protocol_version       = length(local.custom_aliases) > 0 ? "TLSv1.2_2021" : "TLSv1"
  }
}
