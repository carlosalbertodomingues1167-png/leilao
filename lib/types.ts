export type AuctionStatus = "scheduled" | "open" | "closed" | "cancelled"
export type LotStatus = "available" | "sold" | "cancelled" | "conditional"
export type BidStatus = "active" | "outbid" | "won" | "cancelled"

export interface Category {
  id: string
  name: string
  slug: string
  icon: string | null
  created_at: string
}

export interface Profile {
  id: string
  cpf: string | null
  full_name: string | null
  nickname: string | null
  rg: string | null
  gender: string | null
  birth_date: string | null
  phone: string | null
  mobile: string | null
  cep: string | null
  street: string | null
  number: string | null
  complement: string | null
  neighborhood: string | null
  city: string | null
  state: string | null
  country: string
  is_admin: boolean
  created_at: string
  updated_at: string
}

export interface Auction {
  id: string
  title: string
  slug: string
  code: string
  category_id: string | null
  description: string | null
  image_url: string | null
  start_date: string
  end_date: string
  status: AuctionStatus
  lot_count: number
  is_financing: boolean
  created_at: string
  updated_at: string
  category?: Category
}

export interface Lot {
  id: string
  auction_id: string
  code: string
  title: string
  slug: string
  description: string | null
  brand: string | null
  model: string | null
  year_manufacture: number | null
  year_model: number | null
  color: string | null
  fuel: string | null
  transmission: string | null
  mileage: number | null
  plate: string | null
  chassis: string | null
  engine: string | null
  power: string | null
  doors: number | null
  seats: number | null
  category: string | null
  condition: string | null
  location: string | null
  starting_bid: number
  current_bid: number | null
  minimum_increment: number
  fipe_price: number | null
  market_price: number | null
  status: LotStatus
  is_financing: boolean
  is_direct_sale: boolean
  direct_sale_price: number | null
  images: string[]
  specifications: Record<string, unknown>
  created_at: string
  updated_at: string
  auction?: Auction
}

export interface Bid {
  id: string
  lot_id: string
  user_id: string
  amount: number
  status: BidStatus
  created_at: string
}

export interface AuctionRegistration {
  id: string
  user_id: string
  auction_id: string
  approved: boolean
  created_at: string
}
