type Link = {
  href: string
  novaAba?: boolean
  rel?: string
}

export const links = {
  plataforma: { href: 'https://www.idpb-ibpms.com.br/Pages/LoginPage.aspx' },
  editora: { href: 'https://sapalavra.com.br/' },
  instagram: {
    href: 'https://www.instagram.com/ibpmontesinai/',
    novaAba: true,
    rel: 'noopener noreferrer',
  },
  telefone: { href: 'tel:+5592981369550' },
  email: { href: 'mailto:institutoibpms@gmail.com' },
} satisfies Record<string, Link>
