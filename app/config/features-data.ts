// ─── Feature Data for Bento Grid / Accordion ─────────────────────────
// Single source of truth for the features section content.

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  icon: string; // SVG path data for the icon
  gradient: string; // CSS gradient for the card background accent
  span?: 'wide' | 'tall' | 'normal'; // Grid span hint for bento layout
  revealDirection?: 'left' | 'right' | 'up' | 'down'; // Entrance animation direction
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'ai-pipelines',
    title: 'AI-Powered Pipelines',
    description:
      'Build intelligent data pipelines that learn from your patterns. Our AI engine automatically optimizes transformations, detects anomalies, and suggests improvements in real-time.',
    icon: 'M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z',
    gradient: 'linear-gradient(135deg, #114C5A 0%, #172836 100%)',
    span: 'wide',
    revealDirection: 'left',
  },
  {
    id: 'smart-connectors',
    title: 'Smart Connectors',
    description:
      'Connect to 200+ data sources with zero-config integrations. From REST APIs to legacy databases — our connectors handle schema mapping automatically.',
    icon: 'M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244',
    gradient: 'linear-gradient(135deg, #FF9932 0%, #FFC801 100%)',
    span: 'normal',
    revealDirection: 'right',
  },
  {
    id: 'real-time-monitoring',
    title: 'Real-Time Monitoring',
    description:
      'Track every data flow with live dashboards. Get instant alerts on pipeline failures, data quality issues, and throughput bottlenecks before they impact your business.',
    icon: 'M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z',
    gradient: 'linear-gradient(135deg, #D9E8E2 0%, #F1F6F4 100%)',
    span: 'tall',
    revealDirection: 'left',
  },
  {
    id: 'auto-scaling',
    title: 'Auto-Scaling Engine',
    description:
      'Handle 10 records or 10 billion. Our infrastructure scales elastically based on workload demands, ensuring consistent performance without manual intervention.',
    icon: 'M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z',
    gradient: 'linear-gradient(135deg, #172836 0%, #114C5A 100%)',
    span: 'normal',
    revealDirection: 'left',
  },
  {
    id: 'collaboration',
    title: 'Team Collaboration',
    description:
      'Share pipelines, review changes, and manage permissions with a Git-like workflow. Version control for data operations makes collaboration seamless.',
    icon: 'M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z',
    gradient: 'linear-gradient(135deg, #114C5A 0%, #D9E8E2 100%)',
    span: 'normal',
    revealDirection: 'right',
  },
  {
    id: 'data-quality',
    title: 'Data Quality Shield',
    description:
      'Automatically validate, cleanse, and enrich your data. ML-powered profiling catches schema drift, missing values, and format inconsistencies at ingest time.',
    icon: 'M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z',
    gradient: 'linear-gradient(135deg, #FFC801 0%, #FF9932 100%)',
    span: 'wide',
    revealDirection: 'right',
  },
];
