import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Building2, 
  Globe, 
  TrendingUp, 
  Users, 
  Mail, 
  Phone, 
  MapPin,
  ChevronRight,
  CheckCircle,
  Target,
  Zap,
  Shield
} from 'lucide-react'
import './App.css'

// Add smooth scrolling behavior
const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  })

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
    alert('Thank you for your inquiry. We will get back to you soon!')
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-3">
              <Building2 className="h-8 w-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-900">WON SOLUTIONS LTD</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-blue-600 transition-colors">About</button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-blue-600 transition-colors">Services</button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-blue-600 transition-colors">Contact</button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden min-h-screen flex items-center">
        <div 
          className="absolute inset-0 bg-gradient-to-br from-blue-50 to-slate-100"
          style={{
            backgroundImage: `url(\'/hero-impact-image.jpg\')`,           backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            opacity: 0.3
          }}
        ></div>
        <div className="relative max-w-7xl mx-auto text-center z-10">
          <Badge className="mb-4 bg-blue-100 text-blue-800 hover:bg-blue-200">
            Pharma • Biotech • Specialty Logistics
          </Badge>
          <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Empowering Healthcare Innovation
            <span className="text-blue-600"> Across Asia</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            WON SOLUTIONS LTD partners with leading Pharma, Biotech, and specialty logistics companies 
            to navigate complex challenges and unlock sustainable growth in Asia's dynamic markets.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700" onClick={() => scrollToSection('contact')}>
              Get Started <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => scrollToSection('services')}>
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="relative max-w-7xl mx-auto z-10">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">About WON SOLUTIONS LTD</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We are a dynamic and forward-thinking consultancy dedicated to empowering businesses 
              in the rapidly evolving healthcare and logistics sectors across Asia.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Target className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>Strategic Focus</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Deep understanding of regional market dynamics and regulatory landscapes 
                  to deliver targeted solutions.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>Expert Team</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Seasoned professionals with extensive backgrounds in healthcare, 
                  life sciences, and supply chain management.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardHeader>
                <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                <CardTitle>Innovation Driven</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Collaborative methodology that transforms strategic visions 
                  into tangible, sustainable successes.
                </p>
              </CardContent>
            </Card>

            {/* Gap Analysis */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <Target className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Gap Analysis</CardTitle>
                <CardDescription>
                  Turning weaknesses into strengths through comprehensive assessment
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Operational Efficiency Assessment</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Regulatory Compliance Gap Analysis</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Strategic Improvement Roadmaps</span>
                </div>
              </CardContent>
            </Card>

            {/* Training & Education */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <Users className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Training & Education</CardTitle>
                <CardDescription>
                  Comprehensive training programs for industry excellence
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Clinical Supply Chain Training</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Regulatory Compliance Education</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Leadership Development Programs</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Principal Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="relative max-w-7xl mx-auto z-10">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Principal</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Meet the experienced leader driving WON SOLUTIONS LTD's strategic vision and operational excellence.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="text-center lg:text-left">
              <img 
                src="/paul-byrne-headshot.jpg" 
                alt="Paul Byrne - Principal, WON SOLUTIONS LTD" 
                className="w-80 h-80 rounded-full mx-auto lg:mx-0 object-cover shadow-xl border-4 border-white"
              />
            </div>

            {/* Profile Content */}
            <div className="space-y-6">
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Paul Byrne</h4>
                <p className="text-xl text-blue-600 font-semibold mb-4">Principal & Founder</p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  Paul brings over 20 years of senior commercial leadership experience in life sciences across APAC and EMEA. 
                  Since establishing his presence in Asia in 2013, he has demonstrated exceptional expertise in global contract 
                  negotiation, financial modeling, and stakeholder alignment.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-blue-200 bg-blue-50">
                  <CardContent className="pt-6">
                    <h5 className="font-semibold text-blue-900 mb-3">Asia-Pacific Expertise</h5>
                    <p className="text-sm text-blue-800">
                      Successfully established and led operations across 11 APAC countries, including the setup of 
                      companies in Singapore and China, with proven track record in specialty logistics.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-green-200 bg-green-50">
                  <CardContent className="pt-6">
                    <h5 className="font-semibold text-green-900 mb-3">Financial Impact</h5>
                    <p className="text-sm text-green-800">
                      Managed $150M+ P&L responsibilities, delivered $40M+ in contracts from year 0 in new markets, 
                      and achieved $10M+ per annum in revenue growth and cost savings.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-3">
                <h5 className="font-semibold text-gray-900">Key Achievements:</h5>
                <div className="grid gap-2">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">Led strategic supply chain consulting across APAC, EU, and North America</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">Spearheaded establishment of clinical services facilities in China</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">Managed complex operations during COVID-19 while maintaining business continuity</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">Expertise in clinical supply chain optimization and patient-centric solutions</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="relative py-20 px-4 sm:px-6 lg:px-8 bg-white overflow-hidden">
        <img 
          src="/consulting-image.jpg" 
          alt="Professional Consulting" 
          className="absolute inset-0 w-full h-full object-cover opacity-5"
        />
        <div className="relative max-w-7xl mx-auto z-10">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Comprehensive consulting services designed to optimize operations, enhance market presence, 
              and drive innovation for our clients.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-6 mb-12">
            {/* Market Access & Commercialization */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <Globe className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Market Access & Commercialization</CardTitle>
                <CardDescription>
                  Strategic guidance for market entry and commercial success
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Market Entry Strategy & Regulatory Pathways</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Go-to-Market Planning & Product Launches</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Commercial Effectiveness & Omnichannel Strategies</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Cell & Gene Therapy Market Entry</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Radiopharmaceuticals Commercialization</span>
                </div>
              </CardContent>
            </Card>

            {/* Supply Chain & Operations */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <TrendingUp className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Supply Chain & Operations Excellence</CardTitle>
                <CardDescription>
                  Optimizing logistics and operational efficiency
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Logistics Optimization & Cost Reduction</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Cold Chain Management Solutions</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Operational Efficiency & Process Improvement</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Cell & Gene Therapy Supply Chain</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Radiopharmaceuticals Logistics</span>
                </div>
              </CardContent>
            </Card>

            {/* Strategic Advisory */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <Shield className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Strategic Advisory</CardTitle>
                <CardDescription>
                  Long-term growth and transformation guidance
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Growth Strategy & Market Opportunities</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Digital Transformation & Technology Adoption</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Regulatory Compliance & Risk Management</span>
                </div>
              </CardContent>
            </Card>

            {/* Gap Analysis */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <Target className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Gap Analysis</CardTitle>
                <CardDescription>
                  Turning weaknesses into strengths through comprehensive assessment
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Operational Efficiency Assessment</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Regulatory Compliance Gap Analysis</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Strategic Improvement Roadmaps</span>
                </div>
              </CardContent>
            </Card>

            {/* Training & Education */}
            <Card className="hover:shadow-xl transition-shadow">
              <CardHeader>
                <Users className="h-8 w-8 text-blue-600 mb-2" />
                <CardTitle>Training & Education</CardTitle>
                <CardDescription>
                  Comprehensive training programs for industry excellence
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Clinical Supply Chain Training</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Regulatory Compliance Education</span>
                </div>
                <div className="flex items-start space-x-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-600">Leadership Development Programs</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Future Services Section */}
          <div className="mt-16">
            <div className="text-center mb-12">
              <h4 className="text-2xl font-bold text-gray-900 mb-4">Future Services</h4>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Expanding our capabilities to meet emerging industry needs and technological advancements.
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* AI-Driven Solutions */}
              <Card className="hover:shadow-xl transition-shadow border-blue-200 bg-blue-50">
                <CardHeader>
                  <Zap className="h-8 w-8 text-blue-600 mb-2" />
                  <CardTitle className="text-blue-900">AI-Driven Solutions</CardTitle>
                  <CardDescription className="text-blue-700">
                    Exploring intelligent automation to enhance logistics, forecasting, and operational decision-making
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-blue-800">Predictive Analytics for Supply Chain Optimization</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-blue-800">Intelligent Demand Forecasting</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-blue-800">Automated Decision Support Systems</span>
                  </div>
                </CardContent>
              </Card>

              {/* ISO Standards Auditing */}
              <Card className="hover:shadow-xl transition-shadow border-green-200 bg-green-50">
                <CardHeader>
                  <Shield className="h-8 w-8 text-green-600 mb-2" />
                  <CardTitle className="text-green-900">ISO Standards Auditing</CardTitle>
                  <CardDescription className="text-green-700">
                    Building capabilities to support ISO-compliant audits and quality assurance frameworks
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-green-800">ISO 9001 Quality Management Systems</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-green-800">ISO 13485 Medical Device Quality Systems</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <CheckCircle className="h-5 w-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-green-800">Compliance Assessment & Gap Analysis</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="relative max-w-7xl mx-auto z-10">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">Contact Us</h3>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Ready to transform your business? Get in touch with our team to discuss 
              how we can support your strategic objectives.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle>Send us a message</CardTitle>
                <CardDescription>
                  Fill out the form below and we'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <div className="space-y-8">
              <Card>
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-gray-600">paul@won-solutions.com</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3 mb-4">
                    <Phone className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-gray-600">+82 (0) 10 845 11 303</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="font-medium">Address</p>
                      <p className="text-gray-600">Won Solutions Ltd<br/>4 Carnegie Street<br/>Lurgan<br/>Craigavon<br/>County Armagh<br/>BT66 6AR<br/>NORTHERN IRELAND</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="pt-6">
                  <h4 className="font-semibold text-blue-900 mb-2">Why Choose WON SOLUTIONS?</h4>
                  <ul className="space-y-2 text-sm text-blue-800">
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4" />
                      <span>Deep Asia-Pacific market expertise</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4" />
                      <span>Proven track record in healthcare & logistics</span>
                    </li>
                    <li className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4" />
                      <span>Collaborative, results-driven approach</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Building2 className="h-6 w-6" />
            <span className="text-xl font-bold">WON SOLUTIONS LTD</span>
          </div>
          <p className="text-gray-400 mb-4">
            Empowering Pharma, Biotech & Specialty Logistics companies across Asia
          </p>
          <p className="text-sm text-gray-500">
            © 2024 WON SOLUTIONS LTD. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
