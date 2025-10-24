import Navigation from '../Navigation';
import { ThemeProvider } from '../ThemeProvider';
import { Router } from 'wouter';

export default function NavigationExample() {
  return (
    <ThemeProvider>
      <Router>
        <Navigation />
        <div className="p-8">
          <p className="text-muted-foreground">Navigation component displayed above</p>
        </div>
      </Router>
    </ThemeProvider>
  );
}
