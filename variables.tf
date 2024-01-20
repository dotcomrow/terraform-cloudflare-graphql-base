variable "cloudflare_account_id" {
  description = "Cloudflare account id"
  type        = string
  nullable = false
}

variable "cloudflare_worker_hostname" {
  description = "cloudflare worker hostname"
  type        = string
  nullable = false
}

variable "cloudflare_worker_url_pattern" {
  description = "cloudflare worker domain"
  type        = string
  nullable = false
}

variable "cloudflare_worker_zone_id" {
  description = "cloudflare worker zone id"
  type        = string
  nullable = false
}

variable "cloudflare_cors_domains" {
  description = "cloudflare cors domains"
  type        = string
  nullable = false
}

variable "google_credentials" {
  description = "google credentials"
  type        = string
  nullable = false
}

variable "google_project_id" {
  description = "google project id"
  type        = string
  nullable = false
}

variable "bucket_name" {
  description = "Bucket name"
  type        = string
  nullable = false
}

variable "r2_access_key_id" {
  description = "value of the r2 access key id"
  type        = string
  nullable = false
}

variable "r2_secret_access_key" {
  description = "value of the r2 secret access key"
  type        = string
  nullable = false
}

variable "r2_account_id" {
  description = "value of the r2 account id"
  type        = string
  nullable = false
}