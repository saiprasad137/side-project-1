import Contact from '../Contact';
import { Router } from 'wouter';
import { Toaster } from '@/components/ui/toaster';

export default function ContactExample() {
  return (
    <Router>
      <Contact />
      <Toaster />
    </Router>
  );
}
