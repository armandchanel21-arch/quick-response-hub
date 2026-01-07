import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import {
  AlertTriangle,
  Shield,
  Clock,
  MapPin,
  Bell,
  ArrowRight,
  Ambulance,
  Flame,
  ShieldAlert,
} from 'lucide-react';

const Index: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const emergencyTypes = [
    { icon: Ambulance, label: 'Medical', color: 'text-red-500 bg-red-50' },
    { icon: Flame, label: 'Fire', color: 'text-orange-500 bg-orange-50' },
    { icon: ShieldAlert, label: 'Crime', color: 'text-purple-500 bg-purple-50' },
  ];

  const features = [
    {
      icon: Clock,
      title: 'Real-Time Response',
      description: 'Alerts are instantly delivered to responders for immediate action.',
    },
    {
      icon: MapPin,
      title: 'GPS Location',
      description: 'Automatic location detection helps responders find you quickly.',
    },
    {
      icon: Bell,
      title: 'Status Updates',
      description: 'Track your alert from submission to resolution in real-time.',
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data is encrypted and only visible to authorized responders.',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 md:py-32">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <div className="container relative">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Emergency Response System
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
                Get Help When Every
                <span className="text-primary"> Second Counts</span>
              </h1>
              
              <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
                Send emergency alerts instantly. Our network of responders receives 
                real-time notifications and dispatches help to your exact location.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                {user ? (
                  <Button 
                    size="lg" 
                    className="text-lg px-8 emergency-pulse"
                    onClick={() => navigate('/dashboard')}
                  >
                    <AlertTriangle className="w-5 h-5 mr-2" />
                    Go to Dashboard
                  </Button>
                ) : (
                  <>
                    <Button 
                      size="lg" 
                      className="text-lg px-8"
                      onClick={() => navigate('/auth?mode=signup')}
                    >
                      Get Started Free
                      <ArrowRight className="w-5 h-5 ml-2" />
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline"
                      className="text-lg px-8"
                      onClick={() => navigate('/auth')}
                    >
                      Sign In
                    </Button>
                  </>
                )}
              </div>

              {/* Emergency Types Preview */}
              <div className="flex flex-wrap justify-center gap-4 mt-12">
                {emergencyTypes.map((type, index) => (
                  <div
                    key={index}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg ${type.color}`}
                  >
                    <type.icon className="w-5 h-5" />
                    <span className="font-medium">{type.label}</span>
                  </div>
                ))}
                <div className="flex items-center gap-2 px-4 py-2 rounded-lg bg-muted text-muted-foreground">
                  <span className="font-medium">+ 3 more</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Choose AlertResponse?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Built for speed, reliability, and ease of use when you need help the most.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature, index) => (
                <Card key={index} className="text-center card-hover border-0 shadow-md">
                  <CardContent className="pt-8 pb-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <feature.icon className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Preview */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Simple 3-Step Process
                </h2>
                <p className="text-lg text-muted-foreground">
                  Getting help has never been easier.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    1
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Press Emergency</h3>
                  <p className="text-muted-foreground">
                    Click the emergency button to open the alert form.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    2
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Share Details</h3>
                  <p className="text-muted-foreground">
                    Provide your location and describe the emergency.
                  </p>
                </div>

                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                    3
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Help Arrives</h3>
                  <p className="text-muted-foreground">
                    Responders are notified and dispatched immediately.
                  </p>
                </div>
              </div>

              <div className="text-center mt-10">
                <Link to="/how-it-works">
                  <Button variant="outline" size="lg">
                    Learn More
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Stay Protected?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto mb-8">
              Create your free account today and have peace of mind knowing help is just a button press away.
            </p>
            <Link to={user ? '/dashboard' : '/auth?mode=signup'}>
              <Button 
                size="lg" 
                variant="secondary"
                className="text-lg px-8"
              >
                {user ? 'Go to Dashboard' : 'Get Started Free'}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 border-t">
          <div className="container flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold">AlertResponse</span>
            </div>
            <nav className="flex gap-6">
              <Link to="/how-it-works" className="text-sm text-muted-foreground hover:text-foreground">
                How It Works
              </Link>
              <Link to="/auth" className="text-sm text-muted-foreground hover:text-foreground">
                Sign In
              </Link>
            </nav>
            <p className="text-sm text-muted-foreground">
              © {new Date({
  projectId: PROJECT_ID,
  keyFilename: process.env.GOOGLE_APPLICATION_CREDENTIALS,
  apiKey: GOOGLE_CLOUD_API_KEY,
  billing: {
    ...BILLING_CONFIG,
    ensurePayment: true,
    validateBillingAccount: true
  }
}).getFullYear()} AlertResponse
            </p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Index;
