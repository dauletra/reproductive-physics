import clsx from 'clsx';
import Heading from '@theme/Heading';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

const ResourcesList = [
  {
    title: 'Интерактивті жаттығулар',
    icon: '🔬',
    description: 'Физика тақырыптары бойынша интерактивті тапсырмалар мен тесттер',
    link: '/docs/prepared-tasks/interactive',
  },
  {
    title: 'Функционалдық тапсырмалар',
    icon: '📐',
    description: 'Есептер мен практикалық тапсырмалар базасы',
    link: '/docs/prepared-tasks/functional',
  },
  {
    title: 'Шығармашылық тапсырмалар',
    icon: '💡',
    description: 'Зерттеу жұмыстары мен жобалық тапсырмалар',
    link: '/docs/prepared-tasks/creative',
  },
  {
    title: 'Әдістеме',
    icon: '📚',
    description: 'ЖИ арқылы тапсырма құрастыру әдістері мен нұсқаулар',
    link: '/docs/metodology',
  },
];

function ResourceCard({title, icon, description, link}) {
  return (
    <div className={clsx('col col--6', styles.resourceCard)}>
      <Link to={link} className={styles.cardLink}>
        <div className={styles.card}>
          <div className={styles.cardIcon}>{icon}</div>
          <Heading as="h3" className={styles.cardTitle}>{title}</Heading>
          <p className={styles.cardDescription}>{description}</p>
        </div>
      </Link>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className={styles.quickAccess}>
          <Heading as="h2" className={styles.sectionTitle}>
            Бөлімдер
          </Heading>
          <div className="row">
            {ResourcesList.map((props, idx) => (
              <ResourceCard key={idx} {...props} />
            ))}
          </div>
        </div>

        <div className={styles.aboutSection}>
          <p>
            <strong>Re-productive</strong> — физика пәні мұғалімдеріне арналған ашық білім базасы.
            Барлық материалдар тегін және мұғалімдердің практикалық қажеттіліктері үшін жасалған. Материалдарды сабақтарыңызда еркін қолданыңыз.
          </p>
        </div>
      </div>
    </section>
  );
}
