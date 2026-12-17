import type { HorarioMissa } from '../services/missasService'
import { diasSemana, minutosDoDia } from './format'

export interface ProximaCelebracao {
  horario: HorarioMissa
  quando: string
}

/** Calcula a próxima celebração a partir do relógio local e dos horários ativos. */
export function calcularProximaCelebracao(
  horarios: HorarioMissa[],
  agora = new Date(),
): ProximaCelebracao | null {
  if (horarios.length === 0) return null

  const minutosAgora = agora.getHours() * 60 + agora.getMinutes()

  for (let deslocamento = 0; deslocamento <= 7; deslocamento++) {
    const dia = diasSemana[(agora.getDay() + deslocamento) % 7]
    const doDia = horarios
      .filter((h) => h.dia_semana === dia)
      .sort((a, b) => a.horario.localeCompare(b.horario))

    const achado = doDia.find(
      (h) => deslocamento > 0 || minutosDoDia(h.horario) > minutosAgora,
    )

    if (achado) {
      const quando =
        deslocamento === 0 ? 'Hoje' : deslocamento === 1 ? 'Amanhã' : dia
      return { horario: achado, quando }
    }
  }

  return null
}

/** Agrupa os horários por dia da semana, em ordem litúrgica (domingo primeiro). */
export function agruparPorDia(horarios: HorarioMissa[]) {
  return diasSemana
    .map((dia) => ({
      dia,
      itens: horarios
        .filter((h) => h.dia_semana === dia)
        .sort((a, b) => a.horario.localeCompare(b.horario)),
    }))
    .filter((grupo) => grupo.itens.length > 0)
}
