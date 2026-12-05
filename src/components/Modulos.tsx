import Carrossel from './Carrossel'
import Section from './Section'
import { conteudo } from '../data/conteudo'
import { modulosDoCiclo } from '../data/modulos'

export default function Modulos() {
  const { titulo, ciclos } = conteudo.modulos

  return (
    <Section id="modulos" tone="dark">
      <div className="flex flex-col gap-6">
        <h2 className="text-center text-h2">{titulo}</h2>
        <div className="flex flex-col gap-13">
          {ciclos.map((ciclo, i) => (
            <div key={ciclo.rotulo} className="flex flex-col gap-6">
              <h3 className="text-button">{ciclo.rotulo}</h3>
              <Carrossel
                rotulo={`Módulos do ${ciclo.rotulo}`}
                modulos={modulosDoCiclo(i === 0 ? 1 : 2)}
                onSelecionar={() => {
                  // TODO abrir modal
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
