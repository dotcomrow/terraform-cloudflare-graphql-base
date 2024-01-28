resource "cloudflare_worker_domain" "graphql_base" {
  account_id = var.cloudflare_account_id
  hostname   = var.cloudflare_worker_hostname
  service    = "graphql_base"
  zone_id    = var.cloudflare_worker_zone_id

  depends_on = [ cloudflare_worker_script.graphql_base ]
}

resource "cloudflare_worker_route" "graphql_base_route" {
  zone_id     = var.cloudflare_worker_zone_id
  pattern     = "${var.cloudflare_worker_url_pattern}"
  script_name = cloudflare_worker_script.graphql_base.name
}

resource "cloudflare_workers_kv_namespace" "mapping" {
  account_id = var.cloudflare_account_id
  title      = "graphql_base_mapping"
}

resource "cloudflare_worker_secret" "google_credentials" {
  account_id = var.cloudflare_account_id
  script_name = "graphql_base"
  name = "GOOGLE_CREDENTIALS"
  secret_text = var.google_credentials

  depends_on = [ cloudflare_worker_script.graphql_base ]
}

resource "cloudflare_worker_secret" "storage_admin_credentials_raw" {
  account_id = var.cloudflare_account_id
  script_name = "graphql_base"
  name = "STORAGE_ADMIN_CREDENTIALS"
  secret_text = var.storage_admin_credentials

  depends_on = [ cloudflare_worker_script.graphql_base ]
}

resource "cloudflare_worker_script" "graphql_base" {
  account_id = var.cloudflare_account_id
  name       = "graphql_base"
  content    = file("${path.module}/scripts/dist/index.js")
  compatibility_date = "2023-08-28"
  module = true

    kv_namespace_binding {
        name         = "MAPPING"
        namespace_id = cloudflare_workers_kv_namespace.mapping.id
    }

    plain_text_binding {
        name          =  "CORS_DOMAINS"
        text        =  var.cloudflare_cors_domains
    }

    plain_text_binding {
        name          =  "GOOGLE_PROJECT_ID"
        text        =  var.google_project_id
    }

    plain_text_binding {
      namee = "GOOGLE_DATASET"
      text = var.google_dataset
    }

    r2_bucket_binding {
      name        = "SCHEMAS_BUCKET"
      bucket_name = var.bucket_name
    }
}

output "api_gateway_namespace_id" {
  value = cloudflare_workers_kv_namespace.mapping.id
}

# resource "cloudflare_d1_database" "batch_args_db" {
#   account_id = var.cloudflare_account_id
#   name       = "batch_args_database"
# }