import Footer from '../Footer';
import { Router } from 'wouter';

export default function FooterExample() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <div className="flex-1 p-8">
          <p className="text-muted-foreground">Page content above footer</p>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
