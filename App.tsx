import React from 'react';
import { Switch, Route, Router } from 'wouter';
import * as useHashLocationModule from 'wouter/use-hash-location';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Resume from './pages/Resume';
import PortfolioPage from './pages/PortfolioPage';
import BlogPage from './pages/BlogPage';
import ContactPage from './pages/ContactPage';

const App: React.FC = () => {
  return (
    <Router hook={(useHashLocationModule as any).default}>
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/resume" component={Resume} />
          <Route path="/portfolio" component={PortfolioPage} />
          <Route path="/blog" component={BlogPage} />
          <Route path="/contact" component={ContactPage} />
          <Route>
            <div className="text-center py-40">
              <h1 className="text-4xl font-bold">404 - Page Not Found</h1>
            </div>
          </Route>
        </Switch>
      </Layout>
    </Router>
  );
};

export default App;