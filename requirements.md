

permission
  permission_id       INT PK
  name                VARCHAR UNIQUE      -- 'appointment.create'
  description         VARCHAR

role
  role_id             INT PK
  name                VARCHAR
  scope               ENUM(platform, business)
  business_id         INT FK NULL         -- NULL = platform role or preset business role
  UNIQUE (role_id, scope)                 -- target of the composite FKs below

role_permission
  role_id             INT PK/FK
  permission_id       INT PK/FK

user_role                                 -- platform roles (Client, Provider, Admin)
  app_user_id         INT PK/FK
  role_id             INT PK
  scope               ENUM DEFAULT 'platform' CHECK (scope = 'platform')
  FK (role_id, scope) → role (role_id, scope)

business_member                           -- business roles (Owner, Manager, custom)
  business_id         INT PK/FK
  app_user_id         INT PK/FK
  role_id             INT PK
  scope               ENUM DEFAULT 'business' CHECK (scope = 'business')
  FK (role_id, scope) → role (role_id, scope)

subscription_plan
  plan_id             INT PK
  name                VARCHAR             -- Free, Pro, Premium
  price               DECIMAL(10,2)
  billing_period      ENUM(month, year)

plan_permission                           -- every plan includes the basic permissions
  plan_id             INT PK/FK
  permission_id       INT PK/FK

business_subscription
  business_id         INT PK/FK
  plan_id             INT FK
  status              ENUM(active, past_due, canceled)
  current_period_end  TIMESTAMPTZ