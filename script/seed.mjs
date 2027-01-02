import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

const users = [
  { email: 'bagas.saputra@student.unig.ac.id', full_name: 'Bagas Saputra', nim: '24073121006' },
  { email: 'intan.permata@student.unig.ac.id', full_name: 'Intan Permata', nim: '24073121007' },
  { email: 'yoga.maulana@student.unig.ac.id', full_name: 'Yoga Maulana', nim: '24073121008' },
  { email: 'citra.lestari@student.unig.ac.id', full_name: 'Citra Lestari', nim: '24073121009' },
  { email: 'reza.aditya@student.unig.ac.id', full_name: 'Reza Aditya', nim: '24073121010' },
]

for (const user of users) {
  const { data, error } = await supabase.auth.admin.createUser({
    email: user.email,
    password: 'Password123!',
    user_metadata: {
      full_name: user.full_name,
      nim: user.nim,
    },
    email_confirm: true,
  })

  console.log(error ? `GAGAL ${user.email}: ${error.message}` : `OK ${user.email} → ${data.user.id}`)
}