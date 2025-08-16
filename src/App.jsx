import React from 'react';
import { Button } from '@/components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx';
import { Badge } from '@/components/ui/badge.jsx';
import { Separator } from '@/components/ui/separator.jsx';
import { CheckCircle, Building2, Cog, Clock, DollarSign, Shield, TrendingUp, Users, Database, Globe, Zap, Award, Target, Star, Briefcase, Factory, Lightbulb, CheckCircle2, ArrowRight, TrendingDown, AlertTriangle, DollarSign as DollarSignIcon, Clock as ClockIcon, FileText, CreditCard } from 'lucide-react';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-blue-600 p-3 rounded-lg">
                <Database className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Sage X3 ERP Solution</h1>
                <p className="text-lg text-gray-600">For AKIA Allied Agro Productions Limited</p>
              </div>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              Enterprise Ready
            </Badge>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/agro-processing.webp" 
            alt="Agricultural Processing Facility" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-50/90 to-indigo-100/90"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            Transform Your Business with 
            <span className="text-blue-600"> Sage X3</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A faster, more intuitive and tailored business management solution designed to meet the needs of demanding enterprise users in the agro-processing industry.
          </p>
          <div className="flex justify-center space-x-4">
            <Button size="lg" className="bg-gray-400 cursor-not-allowed" disabled>
              <Zap className="mr-2 h-5 w-5" />
              Get Started
            </Button>
            <Button variant="outline" size="lg" className="border-gray-400 text-gray-400 cursor-not-allowed" disabled>
              <Globe className="mr-2 h-5 w-5" />
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-8 py-4">
            {[
              { name: 'Company Profile', icon: Building2, href: '#company' },
              { name: 'Solution Overview', icon: Cog, href: '#solution' },
              { name: 'Implementation', icon: Clock, href: '#implementation' },
              { name: 'Cost Breakdown', icon: DollarSign, href: '#cost' },
              { name: 'Support & Maintenance', icon: Shield, href: '#support' },
              { name: 'Scalability', icon: TrendingUp, href: '#scalability' }
            ].map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
              >
                <item.icon className="h-4 w-4" />
                <span className="font-medium">{item.name}</span>
              </a>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        
        {/* Company Profile Section */}
        <section id="company" className="scroll-mt-20">
          <Card className="shadow-xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <CardTitle className="flex items-center text-2xl">
                <Building2 className="mr-3 h-6 w-6" />
                Company Profile & Relevant Experience
              </CardTitle>
              <CardDescription className="text-blue-100">
                About DATABYTES INTEGRATED SERVICES LTD
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {/* Company Overview */}
              <div className="p-8 bg-gradient-to-br from-blue-50 to-white">
                <div className="grid lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-start space-x-6 mb-6">
                      <div className="bg-blue-100 p-4 rounded-full">
                        <Target className="h-8 w-8 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Overview of Our Organization</h3>
                      </div>
                    </div>
                    <div className="prose prose-lg text-gray-700 space-y-4">
                      <p className="text-lg leading-relaxed">
                        <strong>DATABYTES INTEGRATED SERVICES LTD</strong> is an organisation dedicated to the development, marketing and support of ERP software solutions (Sage 200, 300, payroll and X3). Since our foundation, we have enjoyed continued success, which we attribute to our policy of specialisation and customer service.
                      </p>
                      <p className="leading-relaxed">
                        Our products are designed to meet the rapidly changing needs of today's business marketplace. Built on the latest development in hardware and software technology, our solutions are the result of a carefully planned programme of research and development.
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <img 
                      src="/databytes-team.png" 
                      alt="Databytes Integrated Services Team" 
                      className="w-full h-80 object-cover rounded-lg shadow-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent rounded-lg"></div>
                  </div>
                </div>

                {/* Key Strengths */}
                <div className="mt-8 grid md:grid-cols-3 gap-6">
                  <Card className="bg-white border-l-4 border-l-blue-500 shadow-md hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        <Users className="h-6 w-6 text-blue-600" />
                        <h4 className="font-semibold text-gray-900">Expert Team</h4>
                      </div>
                      <p className="text-gray-600 text-sm">
                        Talented and highly motivated professionals with backgrounds in financial institutions and software development.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-l-4 border-l-green-500 shadow-md hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        <Star className="h-6 w-6 text-green-600" />
                        <h4 className="font-semibold text-gray-900">Customer Service</h4>
                      </div>
                      <p className="text-gray-600 text-sm">
                        Total dedication to customer service with comprehensive pre- and post-implementation assistance.
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="bg-white border-l-4 border-l-purple-500 shadow-md hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        <Globe className="h-6 w-6 text-purple-600" />
                        <h4 className="font-semibold text-gray-900">Multi-Platform</h4>
                      </div>
                      <p className="text-gray-600 text-sm">
                        Support for various platforms including DOS, UNIX, LINUX, SQL, ORACLE, Windows NT and LAN.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Separator />

              {/* Experience Section */}
              <div className="p-8 bg-gradient-to-br from-green-50 to-white">
                <div className="flex items-start space-x-6">
                  <div className="bg-green-100 p-4 rounded-full">
                    <Briefcase className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Experience in ERP Implementation</h3>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      Our extensive experience in implementing ERP solutions for agro-processing and manufacturing firms positions us as the ideal partner for your digital transformation journey. We understand the unique challenges and requirements of these industries.
                    </p>
                  </div>
                </div>
              </div>

              <Separator />

              {/* Case Study Section */}
              <div className="p-8 bg-gradient-to-br from-orange-50 to-white">
                <div className="mb-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-orange-100 p-4 rounded-full">
                      <Factory className="h-8 w-8 text-orange-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">Client Case Study</h3>
                      <p className="text-orange-600 font-medium">Success Story: Kates Associated Industries Limited</p>
                    </div>
                  </div>
                </div>

                {/* Case Study Content */}
                <div className="space-y-8">
                  {/* Background */}
                  <Card className="bg-white shadow-lg border-l-4 border-l-orange-500">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-orange-100 p-3 rounded-full">
                          <Lightbulb className="h-6 w-6 text-orange-600" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl font-semibold text-gray-900 mb-3">Background</h4>
                          <p className="text-gray-700 leading-relaxed">
                            <strong>Kates Associated Industries Limited</strong>, a beauty product manufacturing company specializing in cosmetics, skincare, and personal care products, faced significant operational challenges before implementing Sage ERP. These issues severely impacted efficiency, profitability, and accountability across all departments.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Challenges */}
                  <Card className="bg-white shadow-lg border-l-4 border-l-red-500">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4 mb-6">
                        <div className="bg-red-100 p-3 rounded-full">
                          <AlertTriangle className="h-6 w-6 text-red-600" />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-gray-900">The Challenges</h4>
                          <p className="text-gray-600 mt-2">Eight critical problems hindering growth and operational effectiveness:</p>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-4">
                        {[
                          { icon: ClockIcon, title: "Time Wasting During Production", desc: "Manual processes and disconnected departments causing delays" },
                          { icon: TrendingDown, title: "Material Wastage", desc: "Substantial wastage of raw materials due to poor tracking" },
                          { icon: DollarSignIcon, title: "Costing Problems", desc: "Manual costing methods prone to errors and lack of detail" },
                          { icon: Shield, title: "Material Theft", desc: "Missing materials without immediate detection" },
                          { icon: Clock, title: "Procurement Delays", desc: "Manual requisitioning causing production bottlenecks" },
                          { icon: FileText, title: "Delayed Reporting", desc: "Siloed data leading to errors and inconsistencies" },
                          { icon: Database, title: "Poor Documentation", desc: "Paper-based records and inconsistent filing practices" },
                          { icon: CreditCard, title: "Cash Management Issues", desc: "Lack of real-time visibility into financial obligations" }
                        ].map((challenge, index) => (
                          <div key={index} className="flex items-start space-x-3 p-4 bg-red-50 rounded-lg">
                            <challenge.icon className="h-5 w-5 text-red-600 mt-1 flex-shrink-0" />
                            <div>
                              <h5 className="font-semibold text-gray-900 text-sm">{challenge.title}</h5>
                              <p className="text-gray-600 text-xs mt-1">{challenge.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Solutions */}
                  <Card className="bg-white shadow-lg border-l-4 border-l-green-500">
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4 mb-6">
                        <div className="bg-green-100 p-3 rounded-full">
                          <CheckCircle2 className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                          <h4 className="text-xl font-semibold text-gray-900">How Sage ERP Addressed These Challenges</h4>
                          <p className="text-gray-600 mt-2">Comprehensive solutions that transformed operations:</p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {[
                          { title: "Production Efficiency", desc: "Integrated production planning and real-time data visibility enabled quick adjustments and proactive problem-solving." },
                          { title: "Material Control", desc: "Accurate Bill of Materials and inventory optimization prevented over-ordering and reduced spoilage." },
                          { title: "Cost Accuracy", desc: "Automated cost calculation and real-time financial integration eliminated manual reconciliation." },
                          { title: "Security Enhancement", desc: "Enhanced inventory control with granular tracking and user-based permissions." },
                          { title: "Streamlined Procurement", desc: "Automated requisitioning and centralized Purchase Order management." },
                          { title: "Real-time Reporting", desc: "Centralized database ensuring consistent, up-to-date data across the organization." },
                          { title: "Document Management", desc: "Digital repository with standardized data entry and comprehensive audit trails." },
                          { title: "Financial Visibility", desc: "Integrated financial modules with real-time cash position dashboards." }
                        ].map((solution, index) => (
                          <div key={index} className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg">
                            <CheckCircle className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                            <div>
                              <h5 className="font-semibold text-gray-900 text-sm">{solution.title}</h5>
                              <p className="text-gray-600 text-xs mt-1">{solution.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Results */}
                  <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <Award className="h-8 w-8" />
                        <h4 className="text-xl font-semibold">Transformation Results</h4>
                      </div>
                      <p className="leading-relaxed">
                        By implementing Sage ERP, Kates Associated Industries Limited achieved remarkable transformation in operational efficiency and financial control. The integrated solution provided essential visibility, automation, and accountability tools, resulting in improved profitability, enhanced operational control, reduced waste, eliminated theft, and streamlined processes.
                      </p>
                      <div className="mt-4 flex items-center space-x-2 text-blue-100">
                        <ArrowRight className="h-4 w-4" />
                        <span className="text-sm">Positioned for sustained growth in the competitive beauty products industry</span>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Solution Overview Section */}
        <section id="solution" className="scroll-mt-20">
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
              <CardTitle className="flex items-center text-2xl">
                <Cog className="mr-3 h-6 w-6" />
                Solution Overview
              </CardTitle>
              <CardDescription className="text-green-100">
                Sage X3 - Next Generation Business Management Solution
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
                <div>
                  <h3 className="text-2xl font-semibold mb-4 text-gray-900">Recommended Solution: Sage X3</h3>
                  <p className="text-gray-600 text-lg mb-6">
                    Sage X3 is a faster, more intuitive, and tailored business management solution designed to meet the needs of demanding enterprise users. It provides world-class technology and solid functionality at a fraction of the complexity and cost of typical enterprise ERP and HCM software.
                  </p>
                </div>
                <div className="relative">
                  <img 
                    src="/sage-x3-dashboard.png" 
                    alt="Sage X3 Dashboard Interface" 
                    className="w-full h-64 object-cover rounded-lg shadow-lg border"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-green-900/10 to-transparent rounded-lg"></div>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <Card className="text-center p-6 bg-blue-50">
                  <Zap className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h4 className="font-semibold text-lg mb-2">Faster</h4>
                  <p className="text-gray-600 text-sm">Embrace change at speed with a solution to manage all core business processes and workflows</p>
                </Card>
                <Card className="text-center p-6 bg-green-50">
                  <Users className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h4 className="font-semibold text-lg mb-2">Intuitive</h4>
                  <p className="text-gray-600 text-sm">Robust solution accessible via web browser, providing freedom to work anywhere without constraint</p>
                </Card>
                <Card className="text-center p-6 bg-purple-50">
                  <Award className="h-12 w-12 text-purple-600 mx-auto mb-4" />
                  <h4 className="font-semibold text-lg mb-2">Tailored</h4>
                  <p className="text-gray-600 text-sm">Built-in functionality can be adjusted to accommodate your company's unique business rules and processes</p>
                </Card>
              </div>

              <h3 className="text-xl font-semibold mb-6 text-gray-900">Key Modules and Functionalities</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h4 className="font-semibold text-lg mb-4 text-blue-600">Financial Management</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• General ledger and accounts receivable/payable</li>
                    <li>• Cash management and bank management</li>
                    <li>• Fixed assets and cost accounting</li>
                    <li>• Financial reporting and analytical dimensions</li>
                    <li>• Tax rules and VAT/WHT calculations</li>
                  </ul>
                </Card>
                
                <Card className="p-6">
                  <h4 className="font-semibold text-lg mb-4 text-green-600">Supply Chain Management</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Purchasing and procurement workflows</li>
                    <li>• Multi-location inventory management</li>
                    <li>• Raw materials and finished goods tracking</li>
                    <li>• Quality control and traceability</li>
                    <li>• Work-in-Progress monitoring</li>
                  </ul>
                </Card>
                
                <Card className="p-6">
                  <h4 className="font-semibold text-lg mb-4 text-purple-600">Production Management</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Production planning and scheduling</li>
                    <li>• Bill of materials and formulas</li>
                    <li>• Quality control and production analysis</li>
                    <li>• Work order management</li>
                    <li>• Production cost control</li>
                  </ul>
                </Card>
                
                <Card className="p-6">
                  <h4 className="font-semibold text-lg mb-4 text-orange-600">Sales & Distribution</h4>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Customer relationship management</li>
                    <li>• Order-to-cash process</li>
                    <li>• Sales force management</li>
                    <li>• Real-time inventory insights</li>
                    <li>• International distribution support</li>
                  </ul>
                </Card>
              </div>

              {/* Case Study: Moisture and Yield Adjustment */}
              <div className="mt-12 p-8 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg border-l-4 border-l-amber-500">
                <div className="mb-8">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="bg-amber-100 p-4 rounded-full">
                      <Factory className="h-8 w-8 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">Case Study: Moisture and Yield Adjustment</h3>
                      <p className="text-amber-600 font-medium">How Sage X3 Optimizes Production for AKIA Agro Allied Production Limited</p>
                    </div>
                  </div>
                </div>

                {/* Challenge Overview */}
                <Card className="mb-6 shadow-lg border-l-4 border-l-red-500">
                  <CardContent className="p-6">
                    <div className="grid lg:grid-cols-2 gap-6 items-start">
                      <div>
                        <div className="flex items-start space-x-4 mb-4">
                          <div className="bg-red-100 p-3 rounded-full">
                            <AlertTriangle className="h-6 w-6 text-red-600" />
                          </div>
                          <div className="flex-1">
                            <h4 className="text-xl font-semibold text-gray-900 mb-3">The Challenge</h4>
                            <p className="text-gray-700 leading-relaxed mb-4">
                              AKIA Agro Allied Production Limited faces critical challenges in their agricultural processing operations, particularly in managing moisture content and yield optimization across their production lines. Traditional manual processes for monitoring and adjusting these parameters result in significant product losses, inconsistent quality, and reduced profitability.
                            </p>
                          </div>
                        </div>
                        <div className="grid md:grid-cols-1 gap-4">
                          <div className="bg-red-50 p-4 rounded-lg">
                            <h5 className="font-semibold text-red-700 mb-2">Moisture Control Issues</h5>
                            <ul className="text-sm text-gray-600 space-y-1">
                              <li>• Inconsistent moisture levels in raw materials</li>
                              <li>• Manual testing leading to delays and errors</li>
                              <li>• Lack of real-time monitoring capabilities</li>
                              <li>• Difficulty in maintaining optimal storage conditions</li>
                            </ul>
                          </div>
                          <div className="bg-red-50 p-4 rounded-lg">
                            <h5 className="font-semibold text-red-700 mb-2">Yield Optimization Problems</h5>
                            <ul className="text-sm text-gray-600 space-y-1">
                              <li>• Unpredictable yield variations</li>
                              <li>• Inefficient resource allocation</li>
                              <li>• Poor production planning accuracy</li>
                              <li>• Limited traceability of yield factors</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="relative">
                          <img 
                            src="/moisture-sensor.jpg" 
                            alt="Agricultural Moisture Sensor Technology" 
                            className="w-full h-48 object-cover rounded-lg shadow-md"
                          />
                          <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                            Moisture Monitoring Challenge
                          </div>
                        </div>
                        <div className="relative">
                          <img 
                            src="/yield-monitoring.jpg" 
                            alt="Agricultural Yield Monitoring System" 
                            className="w-full h-48 object-cover rounded-lg shadow-md"
                          />
                          <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                            Yield Optimization Need
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Sage X3 Solution */}
                <Card className="mb-6 shadow-lg border-l-4 border-l-green-500">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-green-100 p-3 rounded-full">
                        <CheckCircle2 className="h-6 w-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold text-gray-900 mb-3">Sage X3 Solution</h4>
                        <p className="text-gray-700 leading-relaxed mb-6">
                          Sage X3's advanced manufacturing and quality control modules provide AKIA Agro Allied Production Limited with comprehensive tools to monitor, control, and optimize moisture content and yield throughout their production processes. The integrated approach ensures real-time visibility, automated adjustments, and data-driven decision making.
                        </p>

                        {/* Solution Components */}
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <Card className="bg-green-50 border-green-200">
                              <CardContent className="p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Database className="h-5 w-5 text-green-600" />
                                  <h5 className="font-semibold text-green-700">Real-Time Moisture Monitoring</h5>
                                </div>
                                <ul className="text-sm text-gray-600 space-y-1">
                                  <li>• Integration with moisture sensors and IoT devices</li>
                                  <li>• Automated data collection and logging</li>
                                  <li>• Real-time alerts for moisture deviations</li>
                                  <li>• Historical moisture trend analysis</li>
                                </ul>
                              </CardContent>
                            </Card>

                            <Card className="bg-green-50 border-green-200">
                              <CardContent className="p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <Cog className="h-5 w-5 text-green-600" />
                                  <h5 className="font-semibold text-green-700">Automated Adjustment Controls</h5>
                                </div>
                                <ul className="text-sm text-gray-600 space-y-1">
                                  <li>• Automatic moisture level adjustments</li>
                                  <li>• Predefined control parameters and thresholds</li>
                                  <li>• Integration with drying and conditioning equipment</li>
                                  <li>• Workflow automation for quality control</li>
                                </ul>
                              </CardContent>
                            </Card>
                          </div>

                          <div className="space-y-4">
                            <Card className="bg-green-50 border-green-200">
                              <CardContent className="p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <TrendingUp className="h-5 w-5 text-green-600" />
                                  <h5 className="font-semibold text-green-700">Yield Optimization Engine</h5>
                                </div>
                                <ul className="text-sm text-gray-600 space-y-1">
                                  <li>• Predictive yield modeling and forecasting</li>
                                  <li>• Resource optimization algorithms</li>
                                  <li>• Production planning based on yield predictions</li>
                                  <li>• Continuous improvement recommendations</li>
                                </ul>
                              </CardContent>
                            </Card>

                            <Card className="bg-green-50 border-green-200">
                              <CardContent className="p-4">
                                <div className="flex items-center space-x-3 mb-3">
                                  <FileText className="h-5 w-5 text-green-600" />
                                  <h5 className="font-semibold text-green-700">Quality Traceability</h5>
                                </div>
                                <ul className="text-sm text-gray-600 space-y-1">
                                  <li>• Complete batch tracking and traceability</li>
                                  <li>• Quality parameter documentation</li>
                                  <li>• Compliance reporting and audit trails</li>
                                  <li>• Root cause analysis capabilities</li>
                                </ul>
                              </CardContent>
                            </Card>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Implementation Process */}
                <Card className="mb-6 shadow-lg border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-100 p-3 rounded-full">
                        <Clock className="h-6 w-6 text-blue-600" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-semibold text-gray-900 mb-3">Implementation Process</h4>
                        <p className="text-gray-700 leading-relaxed mb-4">
                          The implementation of moisture and yield adjustment capabilities in Sage X3 for AKIA follows a structured approach ensuring minimal disruption to ongoing operations while maximizing system effectiveness.
                        </p>
                        
                        <div className="space-y-4">
                          {[
                            {
                              phase: "Assessment & Planning",
                              duration: "2 weeks",
                              description: "Comprehensive analysis of current moisture control and yield management processes, identification of key improvement areas, and development of implementation roadmap.",
                              color: "blue"
                            },
                            {
                              phase: "System Configuration",
                              duration: "3 weeks", 
                              description: "Configuration of Sage X3 manufacturing modules, setup of moisture monitoring parameters, and integration with existing production equipment.",
                              color: "green"
                            },
                            {
                              phase: "Testing & Calibration",
                              duration: "2 weeks",
                              description: "Comprehensive testing of moisture sensors, calibration of adjustment mechanisms, and validation of yield optimization algorithms.",
                              color: "purple"
                            },
                            {
                              phase: "Training & Go-Live",
                              duration: "1 week",
                              description: "Staff training on new processes, system go-live support, and initial performance monitoring to ensure optimal operation.",
                              color: "orange"
                            }
                          ].map((step, index) => (
                            <div key={index} className={`p-4 bg-${step.color}-50 rounded-lg border-l-4 border-${step.color}-400`}>
                              <div className="flex justify-between items-start mb-2">
                                <h5 className={`font-semibold text-${step.color}-700`}>{step.phase}</h5>
                                <Badge variant="secondary" className="text-xs">{step.duration}</Badge>
                              </div>
                              <p className="text-sm text-gray-600">{step.description}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Expected Benefits */}
                <Card className="shadow-lg bg-gradient-to-r from-emerald-600 to-green-600 text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center space-x-4 mb-6">
                      <Award className="h-8 w-8" />
                      <h4 className="text-xl font-semibold">Expected Benefits for AKIA Agro Allied Production Limited</h4>
                    </div>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="bg-white/10 p-4 rounded-lg">
                          <h5 className="font-semibold mb-2 flex items-center">
                            <TrendingUp className="h-4 w-4 mr-2" />
                            Operational Improvements
                          </h5>
                          <ul className="text-sm space-y-1 text-green-100">
                            <li>• 25-30% reduction in moisture-related product losses</li>
                            <li>• 15-20% improvement in overall yield efficiency</li>
                            <li>• 40% reduction in manual testing and monitoring time</li>
                            <li>• 90% improvement in process consistency</li>
                          </ul>
                        </div>
                        
                        <div className="bg-white/10 p-4 rounded-lg">
                          <h5 className="font-semibold mb-2 flex items-center">
                            <DollarSign className="h-4 w-4 mr-2" />
                            Financial Impact
                          </h5>
                          <ul className="text-sm space-y-1 text-green-100">
                            <li>• Estimated annual savings of ₦15-20 million</li>
                            <li>• ROI achievement within 12-18 months</li>
                            <li>• Reduced waste disposal costs</li>
                            <li>• Improved product quality premiums</li>
                          </ul>
                        </div>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="bg-white/10 p-4 rounded-lg">
                          <h5 className="font-semibold mb-2 flex items-center">
                            <Shield className="h-4 w-4 mr-2" />
                            Quality & Compliance
                          </h5>
                          <ul className="text-sm space-y-1 text-green-100">
                            <li>• Enhanced product quality consistency</li>
                            <li>• Improved regulatory compliance</li>
                            <li>• Complete audit trail documentation</li>
                            <li>• Reduced quality-related customer complaints</li>
                          </ul>
                        </div>
                        
                        <div className="bg-white/10 p-4 rounded-lg">
                          <h5 className="font-semibold mb-2 flex items-center">
                            <Users className="h-4 w-4 mr-2" />
                            Operational Excellence
                          </h5>
                          <ul className="text-sm space-y-1 text-green-100">
                            <li>• Real-time production visibility</li>
                            <li>• Data-driven decision making</li>
                            <li>• Predictive maintenance capabilities</li>
                            <li>• Scalable solution for future growth</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 text-center">
                      <p className="text-lg font-medium text-green-100">
                        "Sage X3's moisture and yield optimization capabilities will transform AKIA's production efficiency, ensuring consistent quality while maximizing profitability in Nigeria's competitive agro-processing market."
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Implementation Methodology Section */}
        <section id="implementation" className="scroll-mt-20">
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-purple-600 to-pink-600 text-white">
              <CardTitle className="flex items-center text-2xl">
                <Clock className="mr-3 h-6 w-6" />
                Implementation Methodology & Timeline
              </CardTitle>
              <CardDescription className="text-purple-100">
                Structured approach to successful ERP implementation
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid lg:grid-cols-2 gap-8 items-center mb-8">
                <div>
                  <h3 className="text-xl font-semibold mb-4 text-gray-900">Implementation Approach</h3>
                  <p className="text-gray-600 mb-6">
                    Sage X3 offers a comprehensive approach to data migration and implementation, utilizing specialized tools and structured methodologies to ensure efficient and accurate transfer of critical data from existing systems.
                  </p>
                </div>
                <div className="relative">
                  <img 
                    src="/erp-implementation.webp" 
                    alt="ERP Implementation Process" 
                    className="w-full h-64 object-cover rounded-lg shadow-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-900/20 to-transparent rounded-lg"></div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <Card className="p-6 bg-blue-50">
                  <h4 className="font-semibold text-lg mb-4 text-blue-600">Data Migration Tool (DMT)</h4>
                  <p className="text-gray-600 text-sm mb-4">
                    Specifically designed to simplify and accelerate the import of data from non-Sage X3 applications. Automates mapping of data to predefined templates, reducing manual effort and minimizing errors.
                  </p>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li>• Master data (customer records, vendor information)</li>
                    <li>• Transactional data (sales orders, financial transactions)</li>
                    <li>• Automated data integrity maintenance</li>
                  </ul>
                </Card>
                
                <Card className="p-6 bg-green-50">
                  <h4 className="font-semibold text-lg mb-4 text-green-600">Implementation Phases</h4>
                  <div className="space-y-3">
                    {[
                      { phase: 'Define', days: '2.0 days' },
                      { phase: 'Initiate', days: '8.0 days' },
                      { phase: 'Design', days: '30.0 days' },
                      { phase: 'Build', days: '25.0 days' },
                      { phase: 'Validate', days: '5.0 days' },
                      { phase: 'Deploy', days: '8.0 days' },
                      { phase: 'Adopt', days: '8.0 days' }
                    ].map((item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="font-medium text-gray-700">{item.phase}</span>
                        <Badge variant="secondary" className="text-sm">{item.days}</Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>

              <h3 className="text-xl font-semibold mb-4 text-gray-900">Estimated Project Timeline</h3>
              <div className="relative pl-4">
                <div className="absolute left-0 top-0 h-full w-1 bg-gray-200 rounded-full"></div>
                <div className="space-y-6">
                  <div className="relative">
                    <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-bold">1</div>
                    <p className="ml-6 text-gray-700 font-semibold">Project Kick-off & Requirements Gathering (Week 1-2)</p>
                    <p className="ml-6 text-gray-600 text-sm">Initial meetings, detailed scope definition, and data collection.</p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold">2</div>
                    <p className="ml-6 text-gray-700 font-semibold">System Configuration & Customization (Week 3-8)</p>
                    <p className="ml-6 text-gray-600 text-sm">Setting up modules, tailoring workflows, and developing integrations.</p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-purple-500 flex items-center justify-center text-white text-sm font-bold">3</div>
                    <p className="ml-6 text-gray-700 font-semibold">Data Migration & Testing (Week 9-10)</p>
                    <p className="ml-6 text-gray-600 text-sm">Transferring historical data and comprehensive system testing.</p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-orange-500 flex items-center justify-center text-white text-sm font-bold">4</div>
                    <p className="ml-6 text-gray-700 font-semibold">User Training & Go-Live Preparation (Week 11-12)</p>
                    <p className="ml-6 text-gray-600 text-sm">Training end-users and final preparations for system launch.</p>
                  </div>
                  <div className="relative">
                    <div className="absolute -left-3 top-0 h-6 w-6 rounded-full bg-red-500 flex items-center justify-center text-white text-sm font-bold">5</div>
                    <p className="ml-6 text-gray-700 font-semibold">Go-Live & Post-Implementation Support (Week 13 onwards)</p>
                    <p className="ml-6 text-gray-600 text-sm">System launch and ongoing support to ensure smooth operation.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Cost Breakdown Section */}
        <section id="cost" className="scroll-mt-20">
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-orange-600 to-red-600 text-white">
              <CardTitle className="flex items-center text-2xl">
                <DollarSign className="mr-3 h-6 w-6" />
                Cost Breakdown
              </CardTitle>
              <CardDescription className="text-orange-100">
                Detailed investment for your Sage X3 solution (5 Users)
              </CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              {/* Software Licensing */}
              <div className="p-8 bg-gradient-to-br from-blue-50 to-white">
                <div className="flex items-start space-x-6 mb-6">
                  <div className="bg-blue-100 p-4 rounded-full">
                    <Database className="h-8 w-8 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Software Licensing</h3>
                    <p className="text-gray-600 mb-6">
                      Annual subscription for Sage X3 with Manufacturing license for 5 users. Total annual cost: <span className="font-bold text-blue-600 text-xl">$25,872.65</span>
                    </p>
                  </div>
                </div>

                {/* Core License */}
                <Card className="mb-6 border-l-4 border-l-blue-500">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg mb-4 text-blue-600">Core License & Users</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                          <span className="font-medium text-gray-700">Sage X3 Manufacturing License</span>
                          <span className="font-bold text-blue-600">$7,153.67</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Admin User (1)</span>
                          <span className="font-semibold">$2,565.86</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Full User (1)</span>
                          <span className="font-semibold">$1,866.08</span>
                        </div>
                      </div>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Finance User (1)</span>
                          <span className="font-semibold">$739.02</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Distribution Users (2)</span>
                          <span className="font-semibold">$1,478.04</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Manufacturing User (1)</span>
                          <span className="font-semibold">$739.02</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                          <span className="text-gray-600">Transactional User (1)</span>
                          <span className="font-semibold">$58.86</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Included Modules */}
                <Card className="mb-6 border-l-4 border-l-green-500">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg mb-4 text-green-600">Included Base Modules</h4>
                    <div className="grid md:grid-cols-3 gap-3">
                      {[
                        'Financial Management',
                        'Fixed Assets (2,500 assets)',
                        'Purchasing',
                        'Sales & CRM',
                        'Stock/Inventory',
                        'Manufacturing Core',
                        'Development Tools',
                        'English-US Language',
                        'Supervisor & Common Data'
                      ].map((module, index) => (
                        <div key={index} className="flex items-center space-x-2 p-3 bg-green-50 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="text-sm text-gray-700">{module}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Compulsory Add-on Modules */}
                <Card className="border-l-4 border-l-purple-500">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg mb-4 text-purple-600">Compulsory Add-on Modules</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                        <div>
                          <span className="font-medium text-gray-700">Internal Material & Services Requisition</span>
                          <p className="text-xs text-gray-500">Add-on module for internal requisitions</p>
                        </div>
                        <span className="font-bold text-purple-600">$2,000</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                        <div>
                          <span className="font-medium text-gray-700">SEI Reporting Suite</span>
                          <p className="text-xs text-gray-500">Server + Distribution + Full User + Viewer User</p>
                        </div>
                        <span className="font-bold text-purple-600">$3,870</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                        <div>
                          <span className="font-medium text-gray-700">Crystal Reports Developer 2020</span>
                          <p className="text-xs text-gray-500">5 named users for forms customization</p>
                        </div>
                        <span className="font-bold text-purple-600">$402.10</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Optional Modules */}
                <Card className="border-l-4 border-l-purple-500">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg mb-4 text-purple-600">Optional Modules</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                        <div>
                          <span className="font-medium text-gray-700">Preventive Maintenance</span>
                          <p className="text-xs text-gray-500">For preventive and scheduled maintenance for assets servicing</p>
                        </div>
                        <span className="font-bold text-purple-600">$5,000</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Separator />

              {/* Implementation Services */}
              <div className="p-8 bg-gradient-to-br from-green-50 to-white">
                <div className="flex items-start space-x-6 mb-6">
                  <div className="bg-green-100 p-4 rounded-full">
                    <Cog className="h-8 w-8 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Implementation Services</h3>
                    <p className="text-gray-600 mb-6">
                      Comprehensive implementation services for smooth deployment. Total cost: <span className="font-bold text-green-600 text-xl">₦24,140,182.40</span>
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-l-4 border-l-green-500">
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-lg mb-4 text-green-600">Configuration & Setup</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• System configuration and module setup</li>
                        <li>• Business process customization</li>
                        <li>• Workflow design and implementation</li>
                        <li>• Security and user access configuration</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-green-500">
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-lg mb-4 text-green-600">Training & Support</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• End-user training programs</li>
                        <li>• Administrator training</li>
                        <li>• Documentation and user manuals</li>
                        <li>• Go-live support and assistance</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-green-500">
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-lg mb-4 text-green-600">Data Migration</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Legacy system data extraction</li>
                        <li>• Data cleansing and validation</li>
                        <li>• Master data migration</li>
                        <li>• Historical transaction import</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-green-500">
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-lg mb-4 text-green-600">Testing & Quality Assurance</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• System integration testing</li>
                        <li>• User acceptance testing</li>
                        <li>• Performance optimization</li>
                        <li>• Security testing and validation</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <Separator />

              {/* Support & Maintenance */}
              <div className="p-8 bg-gradient-to-br from-cyan-50 to-white">
                <div className="flex items-start space-x-6 mb-6">
                  <div className="bg-cyan-100 p-4 rounded-full">
                    <Shield className="h-8 w-8 text-cyan-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Annual Support & Maintenance</h3>
                    <p className="text-gray-600 mb-6">
                      Comprehensive support and maintenance services. Annual cost: <span className="font-bold text-cyan-600 text-xl">₦7,000,000</span>
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {[
                    { title: '24/7 Technical Support', desc: 'Round-the-clock assistance for critical issues' },
                    { title: 'Software Updates', desc: 'Regular updates and security patches' },
                    { title: 'Performance Monitoring', desc: 'Proactive system health monitoring' },
                    { title: 'Bug Fixes', desc: 'Priority resolution of software issues' },
                    { title: 'Knowledge Base Access', desc: 'Comprehensive online documentation' },
                    { title: 'Remote Assistance', desc: 'Direct system access for troubleshooting' }
                  ].map((item, index) => (
                    <Card key={index} className="border-l-4 border-l-cyan-500">
                      <CardContent className="p-4">
                        <h5 className="font-semibold text-cyan-600 text-sm mb-2">{item.title}</h5>
                        <p className="text-xs text-gray-600">{item.desc}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Cloud Hosting */}
              <div className="p-8 bg-gradient-to-br from-orange-50 to-white">
                <div className="flex items-start space-x-6 mb-6">
                  <div className="bg-orange-100 p-4 rounded-full">
                    <Globe className="h-8 w-8 text-orange-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">Cloud Server Infrastructure</h3>
                    <p className="text-gray-600 mb-6">
                      Secure and scalable cloud hosting infrastructure. Annual cost: <span className="font-bold text-orange-600 text-xl">₦4,500,000</span>
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-l-4 border-l-orange-500">
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-lg mb-4 text-orange-600">Infrastructure Features</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• High-availability server architecture</li>
                        <li>• Automated backup and disaster recovery</li>
                        <li>• 99.9% uptime guarantee</li>
                        <li>• Scalable computing resources</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-orange-500">
                    <CardContent className="p-6">
                      <h4 className="font-semibold text-lg mb-4 text-orange-600">Security & Compliance</h4>
                      <ul className="space-y-2 text-sm text-gray-600">
                        <li>• Enterprise-grade security protocols</li>
                        <li>• Data encryption in transit and at rest</li>
                        <li>• Regular security audits and monitoring</li>
                        <li>• Compliance with industry standards</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Investment Summary */}
              <div className="p-8 bg-gradient-to-r from-gray-800 to-gray-900 text-white">
                <h3 className="text-2xl font-bold mb-6 text-center">Investment Summary</h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="bg-white/10 border-white/20">
                    <CardContent className="p-6 text-center">
                      <DollarSign className="h-8 w-8 mx-auto mb-3 text-blue-400" />
                      <h4 className="font-semibold mb-2">Software Licensing</h4>
                      <p className="text-2xl font-bold text-blue-400">$25,872.65</p>
                      <p className="text-sm text-gray-300">Annual subscription</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-white/10 border-white/20">
                    <CardContent className="p-6 text-center">
                      <Cog className="h-8 w-8 mx-auto mb-3 text-green-400" />
                      <h4 className="font-semibold mb-2">Implementation</h4>
                      <p className="text-2xl font-bold text-green-400">₦24.14M</p>
                      <p className="text-sm text-gray-300">One-time cost</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-white/10 border-white/20">
                    <CardContent className="p-6 text-center">
                      <Shield className="h-8 w-8 mx-auto mb-3 text-cyan-400" />
                      <h4 className="font-semibold mb-2">Support & Maintenance</h4>
                      <p className="text-2xl font-bold text-cyan-400">₦7.0M</p>
                      <p className="text-sm text-gray-300">Annual cost</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="bg-white/10 border-white/20">
                    <CardContent className="p-6 text-center">
                      <Globe className="h-8 w-8 mx-auto mb-3 text-orange-400" />
                      <h4 className="font-semibold mb-2">Cloud Hosting</h4>
                      <p className="text-2xl font-bold text-orange-400">₦4.5M</p>
                      <p className="text-sm text-gray-300">Annual cost</p>
                    </CardContent>
                  </Card>
                </div>
                
                <div className="mt-8 text-center">
                  <p className="text-lg text-gray-300 mb-2">Total First Year Investment</p>
                  <p className="text-4xl font-bold text-yellow-400">₦36.14M + $25,872.65</p>
                  <p className="text-sm text-gray-400 mt-2">Subsequent years: ₦11.5M + $25,872.65 annually</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Support & Maintenance Section */}
        <section id="support" className="scroll-mt-20">
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white">
              <CardTitle className="flex items-center text-2xl">
                <Shield className="mr-3 h-6 w-6" />
                Support & Maintenance Plan
              </CardTitle>
              <CardDescription className="text-cyan-100">
                Ensuring continuous operation and optimal performance
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Post-Implementation Support Structure</h3>
                <p className="text-gray-600 mb-4">
                  Our dedicated support team is committed to providing timely and effective assistance to ensure your Sage X3 solution operates smoothly post-implementation.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>• Dedicated support portal for ticket submission and tracking</li>
                  <li>• Phone and email support during business hours</li>
                  <li>• Remote assistance for quick issue resolution</li>
                  <li>• Regular check-ins and performance reviews</li>
                </ul>
              </div>

              <Separator className="my-8" />

              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">SLA Response Times</h3>
                <p className="text-gray-600 mb-4">
                  We adhere to strict Service Level Agreements (SLAs) to ensure minimal disruption to your operations.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>• Critical issues: 1-hour response time, 4-hour resolution target</li>
                  <li>• High issues: 2-hour response time, 8-hour resolution target</li>
                  <li>• Medium issues: 4-hour response time, 24-hour resolution target</li>
                  <li>• Low issues: 8-hour response time, 48-hour resolution target</li>
                </ul>
              </div>

              <Separator className="my-8" />

              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Upgrade and Enhancement Strategy</h3>
                <p className="text-gray-600 mb-4">
                  We ensure your Sage X3 solution remains current with the latest features and security updates.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>• Regular software updates and patches</li>
                  <li>• Access to new features and modules as they become available</li>
                  <li>• Proactive recommendations for system enhancements</li>
                  <li>• Version upgrade assistance</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Scalability & Future Readiness Section */}
        <section id="scalability" className="scroll-mt-20">
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white">
              <CardTitle className="flex items-center text-2xl">
                <TrendingUp className="mr-3 h-6 w-6" />
                Scalability & Future Readiness
              </CardTitle>
              <CardDescription className="text-yellow-100">
                Growing with your business, adapting to future demands
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Ability of the solution to scale with business growth</h3>
                <p className="text-gray-600 mb-4">
                  Sage X3 is designed to support your business as it grows, from increased transaction volumes to expanding user bases.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>• Supports unlimited users and companies</li>
                  <li>• Handles high transaction volumes efficiently</li>
                  <li>• Flexible architecture allows for easy addition of new modules and functionalities</li>
                  <li>• Cloud-ready deployment options for elastic scalability</li>
                </ul>
              </div>

              <Separator className="my-8" />

              <div>
                <h3 className="text-xl font-semibold mb-4 text-gray-900">Flexibility for multi-location expansion</h3>
                <p className="text-gray-600 mb-4">
                  Expand your operations globally with Sage X3's robust multi-site and multi-legislation capabilities.
                </p>
                <ul className="list-disc list-inside text-gray-600 space-y-1">
                  <li>• Supports 24 legislations and 15 languages out-of-the-box</li>
                  <li>• Centralized management of multiple sites and subsidiaries</li>
                  <li>• Intercompany transactions and consolidated reporting</li>
                  <li>• Adaptable to local regulatory requirements</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Accept Proposal Section */}
        <section className="text-center py-12">
          <Card className="shadow-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Business?</h3>
              <p className="text-lg mb-6 text-green-100">
                Take the next step towards operational excellence with Sage X3
              </p>
              <Button 
                size="lg" 
                className="bg-white text-green-600 hover:bg-gray-100 px-8 py-3 text-lg font-semibold"
                onClick={() => {
                  const subject = encodeURIComponent('Sage X3 ERP Proposal Acceptance - AKIA Agro Allied Productions Limited');
                  const body = encodeURIComponent(`Dear Sir,
The Managing Director Akia Agro-Allied Productions Limited

ATTENTION: ELO OKULA

We are pleased to accept your Sage X3 ERP proposal for our organization.

Please proceed with the implementation as outlined in your comprehensive proposal.

Best regards,
AKIA Agro Allied Productions Limited

---

Contact Information:
DATABYTES INTEGRATED SERVICES LTD
8, Ojota Road, opposite Kosofe LG Area office, Ogudu
LAGOS

Tel: 08029277111
Email: info@databytesintegratedservices.com`);
                  
                  window.location.href = `mailto:info@databytesintegratedservices.com?subject=${subject}&body=${body}`;
                }}
              >
                <CheckCircle className="mr-2 h-5 w-5" />
                Accept This Proposal
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; {new Date().getFullYear()} DATABYTES INTEGRATED SERVICES LTD. All rights reserved.</p>
          <p className="text-sm text-gray-400 mt-2">Powered by Sage X3</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

