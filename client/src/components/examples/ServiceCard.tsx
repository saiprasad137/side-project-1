import ServiceCard from '../ServiceCard';
import { Code2 } from 'lucide-react';

export default function ServiceCardExample() {
  return (
    <div className="p-8 max-w-md">
      <ServiceCard
        icon={Code2}
        title="Custom Development"
        description="Build tailored solutions that perfectly fit your business needs with our expert development team."
      />
    </div>
  );
}
