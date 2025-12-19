import Card from '@/components/ui/Card';
import Button from '@/components/ui/Button';

export default function Home() {
  return (
    <section className="home">

      {/* Introducción */}
      <Card title="Bienvenido a Zipaquirá FC">
        <p>
          Zipaquirá Fútbol Club es un equipo con historia, constancia y visión a largo plazo
          dentro del universo de Hattrick.org.
        </p>
        <p>
          Fundado y gestionado con pasión, el club representa una forma de entender el fútbol
          basada en el trabajo progresivo, la planificación y el respeto por el proceso.
        </p>
        <p>
          Este sitio reúne la información deportiva más relevante del equipo y refleja su
          evolución constante.
        </p>
      </Card>

      {/* Estado del club */}
      <Card title="Zipaquirá Fútbol Club">
        <p><strong>División:</strong> V</p>
        <p><strong>Posición actual:</strong> 3°</p>
      </Card>

      {/* Partidos */}
      <div className="home__grid">
        <Card title="Último partido">
          <p>Zipaquirá FC 2 – 1 Rival FC</p>
          <p>Local · 12 Sep 2025</p>
        </Card>

        <Card title="Próximo partido">
          <p>Zipaquirá FC vs Otro FC</p>
          <p>Visitante · 19 Sep 2025</p>
        </Card>
      </div>

      {/* Títulos */}
      <Card title="Títulos del club">
        <ul className="titles">
          <li>🏆 Liga V División — 2021</li>
          <li>🏆 Copa Regional — 2023</li>
        </ul>
      </Card>

      {/* CTA */}
      <div className="home__cta">
        <Button variant="primary">Ver todos los partidos</Button>
      </div>
    </section>
  );
}