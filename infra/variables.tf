variable "aws_region" {
  description = "Primary AWS region for regional resources (S3)."
  type        = string
  default     = "eu-north-1"
}

variable "aws_profile" {
  description = "AWS CLI profile used by Terraform."
  type        = string
  default     = "default"
}

variable "project_name" {
  description = "Project identifier used for resource naming and tags."
  type        = string
  default     = "aws-serverless-portfolio"
}

variable "domain_name" {
  description = "Custom domain name (optional). Leave empty to use only the default CloudFront domain."
  type        = string
  default     = ""
}

variable "include_www" {
  description = "Also include the www subdomain in the ACM certificate and CloudFront aliases."
  type        = bool
  default     = true
}

variable "attach_custom_domain" {
  description = "Set to true only after the ACM DNS validation CNAME records have been added and validated."
  type        = bool
  default     = false
}

variable "budget_limit_usd" {
  description = "Monthly AWS cost budget threshold in USD."
  type        = string
  default     = "1.0"
}

variable "budget_alert_email" {
  description = "Email address for AWS Budgets notifications."
  type        = string
}
