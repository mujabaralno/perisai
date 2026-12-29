import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

const {data, error} = await supabase.auth.admin.createUser({
    email: " ",
    password: " ",
    user_metadata: {
        full_name: " ",
        nim: ' '
    },
    email_confirm: true
})

console.log(error ?? data.user.id)

