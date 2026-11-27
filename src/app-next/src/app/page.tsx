const nav = ['Dashboard', 'Planificador', 'Estudio de contenido', 'Calendario', 'Aprobaciones', 'Publicaciones', 'Analítica', 'Bandeja de entrada', 'Identidad de marca', 'Configuración'];
const icons = ['⌂', '▦', '✧', '▣', '☑', '▤', '▥', '✉', '◉', '⚙'];
const days = ['Lun 19', 'Mar 20', 'Mié 21', 'Jue 22', 'Vie 23', 'Sáb 24', 'Dom 25'];
const posts = [
  ['Ideas para conectar con tu comunidad', 'Una historia detrás de tu marca'],
  ['Detrás de cámaras: nuestro proceso'],
  ['Tres ideas para crecer en redes', 'Un vistazo a nuestro espacio'],
  ['Presentamos nuestro nuevo proyecto'],
  ['Historias que nos inspiran', 'Preguntas de la comunidad'],
  ['Inspiración para el fin de semana'],
  ['Pausa, inspira y vuelve a crear'],
];

export default function Home() {
  return <div className="shell">
    <aside className="sidebar">
      <div className="brand"><span className="logo">✳</span><div><strong>GrowthAI</strong><small>Tu equipo de marketing inteligente</small></div></div>
      <p className="side-label">ESPACIO DE TRABAJO</p>
      <nav aria-label="Secciones previstas">{nav.map((name, i) => <div className={'nav-item ' + (i === 0 ? 'active' : '')} key={name}><span>{icons[i]}</span>{name}</div>)}</nav>
      <div className="side-card"><b>Cuentas conectadas</b><small>Vista de ejemplo</small>{['Instagram', 'Facebook', 'LinkedIn'].map((name, i) => <div className="account" key={name}><span className={'social social-' + i}>{['◎', 'f', 'in'][i]}</span><div>{name}<small>Cuenta de ejemplo</small></div><i /></div>)}</div>
      <div className="side-card credits"><span>Tu espacio de IA</span><strong>Listo para crecer</strong><div className="progress"><i /></div><small>Configura tu marca para comenzar</small></div>
    </aside>
    <main>
      <header><div><p className="eyebrow">TU ESPACIO DE TRABAJO &nbsp; / &nbsp; RESUMEN</p><h1>Buenos días, equipo <span>✦</span></h1><p>Todo lo que necesitas para hacer crecer tu marca, en un solo lugar.</p></div><div className="header-right"><span className="demo-pill">● Vista de demostración</span><div className="profile"><span>G</span><div>GrowthAI<small>Espacio de trabajo</small></div></div></div></header>
      <div className="notice"><strong>Explora GrowthAI</strong><span>Los datos de esta pantalla son ilustrativos y no representan resultados reales.</span></div>
      <section className="metrics" aria-label="Resumen de ejemplo">{[['Próximas publicaciones','24','▣'],['Interacciones esta semana','8.7K','⌁'],['Contenido creado','56','▤'],['Tiempo ahorrado','16.5 h','◷']].map(([label,value,icon],i) => <div className="panel metric" key={label}><div><span>{label}</span><strong>{value}</strong><small>Datos de ejemplo</small></div><div className={'metric-icon color-' + i}>{icon}</div></div>)}</section>
      <div className="columns"><div className="primary"><section className="panel calendar"><div className="heading"><div><h2>Calendario de contenido</h2><p>Una vista de tu próxima semana</p></div><span className="tag">Semana de ejemplo</span></div><div className="toolbar"><strong>19 – 25 de mayo, 2025</strong><span>Vista semanal</span></div><div className="scroll"><div className="calendar-grid">{days.map((day,i) => <div className={'day ' + (i === 2 ? 'selected' : '')} key={day}><div className="day-title">{day}</div>{posts[i].map((post,j) => <article className="post" key={post}><div className="post-meta"><span className={'network n' + ((i+j)%3)}>{['IG','f','in'][(i+j)%3]}</span>{j ? '14:00' : '10:00'}</div><div className={'art art-' + ((i+j)%5)}>✦</div><p>{post}</p><span className={'status ' + (i === 4 ? 'draft' : i === 3 ? 'review' : '')}>{i === 4 ? 'Borrador' : i === 3 ? 'En revisión' : 'Programado'}</span></article>)}</div>)}</div></div></section>
      <section className="panel pipeline"><div className="heading"><div><h2>Flujo de contenido</h2><p>Del primer concepto a la publicación</p></div></div><div className="pipeline-items">{[['✧','Ideas','18'],['✎','En progreso','12'],['▤','En revisión','7'],['✓','Aprobado','24'],['▣','Programado','24']].map(([icon,label,num]) => <div className="pipeline-item" key={label}><span>{icon}</span><div><small>{label}</small><strong>{num}</strong></div></div>)}</div><small>Cifras de ejemplo</small></section></div>
      <aside className="right"><section className="panel"><div className="heading"><h2>Rendimiento del contenido</h2><small>Esta semana</small></div><div className="chart"><div className="chart-labels"><span>15K</span><span>10K</span><span>5K</span><span>0</span></div><svg viewBox="0 0 300 130" preserveAspectRatio="none" role="img" aria-label="Gráfica ilustrativa de rendimiento"><path className="grid" d="M0 10H300 M0 48H300 M0 86H300 M0 124H300"/><polyline className="line blue" points="0,92 35,78 70,64 105,70 140,49 175,60 210,43 250,25 300,45"/><polyline className="line purple" points="0,108 35,105 70,92 105,101 140,93 175,103 210,87 250,94 300,82"/><polyline className="line green" points="0,122 35,126 70,119 105,122 140,120 175,125 210,120 250,125 300,116"/></svg></div><div className="chart-days"><span>Lun</span><span>Mar</span><span>Mié</span><span>Jue</span><span>Vie</span><span>Sáb</span><span>Dom</span></div><div className="legend"><span>● Alcance</span><span>● Interacciones</span><span>● Clics</span></div><small>Gráfica de ejemplo</small></section>
      <section className="panel"><div className="heading"><h2>Asistente IA</h2><span className="tag">Próximamente</span></div><div className="assistant-box"><span>✧</span><div><strong>Tu creatividad, acompañada.</strong><p>En el futuro podrás recibir ideas y planificar contenido para tu marca desde aquí.</p><p>✦ &nbsp; Ideas adaptadas a tu audiencia</p><p>✦ &nbsp; Planificación de campañas</p></div></div><div className="disabled">El asistente aún no está disponible <span>➤</span></div></section>
      <section className="panel"><div className="heading"><h2>Cola de aprobación</h2><small>Ejemplo</small></div>{['Presentamos nuestro nuevo proyecto','Ideas para conectar con tu comunidad'].map((title,i) => <div className="approval" key={title}><div className={'approval-art art-' + i}>✦</div><div><strong>{title}</strong><small>Pendiente de revisión</small></div></div>)}</section></aside></div>
    </main>
  </div>;
}
