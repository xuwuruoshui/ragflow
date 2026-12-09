---
sidebar_position: 1
sidebar_label: Before You Begin
title: Before You Begin
sidebar_custom_props: {
  categoryIcon: LucideInfo
}
---

# Before You Begin

## Access the Admin UI

System administrators can access the RAGFlow Admin UI in a browser. The current Admin UI entry point is `/admin`, for example `http://192.168.1.5/admin`.

After entering the Admin UI, administrators can check service status, manage user accounts, and configure the code execution sandbox. The Admin UI should be exposed only to trusted administrators.

![Enter The Admin Console](https://raw.githubusercontent.com/infiniflow/ragflow-docs/main/images/enter_the_admin_console.jpg)

Regular users do not need to enter the Admin UI when they use business features such as Datasets, chat, Agent, files, and model providers.

## Initial Administrator Account

The OSS server initializes the Admin service automatically. If no superuser
exists, it uses the email in `DEFAULT_SUPERUSER_EMAIL`, which defaults to
`admin@ragflow.io`. The initial password comes from `DEFAULT_SUPERUSER_PASSWORD`
or `ADMIN_DEFAULT_PASSWORD`. If neither is set, RAGFlow generates a random
password and writes it to
`logs/admin_bootstrap_password.txt`.

The Docker Compose configuration uses `talent-ops@talent.com` and saves the
generated password to `docker/ragflow-logs/admin_bootstrap_password.txt` on the
host. To change an existing superuser's password, use the Admin CLI.

This account is used to initialize the system and create subsequent administrator accounts. It is not recommended as a long-term shared daily operations account.

Create separate accounts for different administrators. In daily administration,
grant the `Superuser` identity only to users who need Admin UI access.
