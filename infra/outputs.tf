output "s3_bucket_name" {
  description = "Private S3 bucket storing the static portfolio files."
  value       = aws_s3_bucket.site.id
}

output "cloudfront_distribution_id" {
  description = "CloudFront distribution ID (for cache invalidations)."
  value       = aws_cloudfront_distribution.site.id
}

output "cloudfront_domain_name" {
  description = "Default CloudFront domain name (use this as CNAME/Alias target in Route 53)."
  value       = aws_cloudfront_distribution.site.domain_name
}

output "site_url" {
  description = "Active HTTPS URL for the portfolio."
  value       = var.attach_custom_domain && var.domain_name != "" ? "https://${var.domain_name}" : "https://${aws_cloudfront_distribution.site.domain_name}"
}

output "acm_validation_records" {
  description = "DNS CNAME records to add in Route 53 (AWS Academy Learner Lab) to validate the ACM certificate."
  value = var.domain_name != "" ? [
    for dvo in aws_acm_certificate.site[0].domain_validation_options : {
      domain = dvo.domain_name
      name   = dvo.resource_record_name
      type   = dvo.resource_record_type
      value  = dvo.resource_record_value
    }
  ] : []
}

output "visitor_counter_table_name" {
  description = "DynamoDB table storing the portfolio visitor counter."
  value       = aws_dynamodb_table.visitor_counter.name
}

output "visitor_counter_function_url" {
  description = "Direct Lambda Function URL for the visitor counter."
  value       = aws_lambda_function_url.visitor_counter.function_url
}

output "visitor_counter_api_url" {
  description = "Public HTTPS endpoint for the visitor counter via CloudFront."
  value       = var.attach_custom_domain && var.domain_name != "" ? "https://${var.domain_name}/api/visits" : "https://${aws_cloudfront_distribution.site.domain_name}/api/visits"
}
