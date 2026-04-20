export function getTimeRemaining(date: Date | string): { days: number; hours: number; minutes: number; seconds: number; text: string } | null {
  const endDate = new Date(date)
  const now = new Date()
  const diff = endDate.getTime() - now.getTime()

  if (diff <= 0) {
    return null
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((diff % (1000 * 60)) / 1000)

  let text = ""
  if (days > 0) {
    text = `${days} ${days === 1 ? "dia" : "dias"}`
  } else if (hours > 0) {
    text = `${hours}h ${minutes}min`
  } else {
    text = `${minutes}min ${seconds}s`
  }

  return { days, hours, minutes, seconds, text }
}

export function formatDistanceToNow(date: Date): string {
  const now = new Date()
  const diff = date.getTime() - now.getTime()

  if (diff < 0) {
    return "Encerrado"
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

  if (days > 0) {
    return `${days} ${days === 1 ? "dia" : "dias"}`
  }

  if (hours > 0) {
    return `${hours} ${hours === 1 ? "hora" : "horas"} e ${minutes} ${minutes === 1 ? "minuto" : "minutos"}`
  }

  return `${minutes} ${minutes === 1 ? "minuto" : "minutos"}`
}

export function formatDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString("pt-BR")
}

export function formatDateTime(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString("pt-BR") + " - " + d.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  })
}
