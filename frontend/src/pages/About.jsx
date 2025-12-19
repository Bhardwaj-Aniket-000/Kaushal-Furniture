import { Award, Users, Factory, TrendingUp, CheckCircle, Target, Eye, Heart } from 'lucide-react';

const About = () => {
  const milestones = [
    { year: '1995', title: 'Company Founded', description: 'Started with a vision to transform educational spaces' },
    { year: '2005', title: '1000+ Schools', description: 'Reached milestone of serving 1000 schools across India' },
    { year: '2015', title: 'ISO Certified', description: 'Achieved ISO 9001:2015 certification for quality' },
    { year: '2025', title: '5000+ Clients', description: 'Trusted by over 5000 educational institutions' }
  ];

  const values = [
    { icon: CheckCircle, title: 'Quality First', description: 'We never compromise on quality and durability' },
    { icon: Users, title: 'Customer Focus', description: 'Your satisfaction is our top priority' },
    { icon: Heart, title: 'Integrity', description: 'Honest and transparent in all our dealings' },
    { icon: TrendingUp, title: 'Innovation', description: 'Constantly improving our products and services' }
  ];

  const stats = [
    { value: '30+', label: 'Years Experience' },
    { value: '5000+', label: 'Happy Clients' },
    { value: '50,000+', label: 'Products Delivered' },
    { value: '25+', label: 'Cities Covered' }
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-600 text-white py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0YzAtMi4yMS0xLjc5LTQtNC00cy00IDEuNzktNCA0IDEuNzkgNCA0IDQgNC0xLjc5IDQtNHptMC0xMGMwLTIuMjEtMS43OS00LTQtNHMtNCAxLjc5LTQgNCA0IDEuNzkgNCA0IDQtMS43OSA0LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 animate-fade-in">About Kaushal School Furniture</h1>
            <p className="text-xl md:text-2xl text-blue-50 animate-fade-in" style={{animationDelay: '0.2s'}}>
              Leading manufacturer of quality school furniture since 1995
            </p>
          </div>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Transforming Educational Spaces for 30+ Years
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Kaushal School Furniture was established in 1995 with a vision to provide high-quality, durable, and ergonomic furniture solutions for educational institutions across India. Over the past three decades, we have grown from a small workshop to one of the most trusted names in school furniture manufacturing.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                Our commitment to excellence, innovation, and customer satisfaction has helped us build lasting relationships with over 5,000 schools, colleges, and educational institutions nationwide.
              </p>
              <p className="text-gray-600 leading-relaxed">
                We take pride in our state-of-the-art manufacturing facility, skilled workforce, and stringent quality control processes that ensure every product meets the highest standards of safety and durability.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 animate-fade-in" style={{animationDelay: '0.2s'}}>
              {stats.map((stat, index) => (
                <div key={index} className="card p-6 text-center hover-lift">
                  <div className="text-4xl font-extrabold text-blue-600 mb-2">{stat.value}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card p-8 hover-lift">
              <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                <Target className="text-blue-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide innovative, ergonomic, and sustainable furniture solutions that enhance the learning environment and contribute to the overall development of students. We strive to exceed customer expectations through continuous improvement and exceptional service.
              </p>
            </div>
            <div className="card p-8 hover-lift">
              <div className="w-16 h-16 bg-cyan-100 rounded-xl flex items-center justify-center mb-6">
                <Eye className="text-cyan-600" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted and preferred brand in educational furniture across India, known for our quality, innovation, and commitment to creating comfortable and conducive learning spaces that inspire excellence in education.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-lg text-gray-600">The principles that guide everything we do</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <div key={index} className="card p-6 text-center hover-lift" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="text-blue-600" size={28} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-lg text-gray-600">Key milestones in our 30-year history</p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <div key={index} className="flex gap-6 items-start animate-fade-in" style={{animationDelay: `${index * 0.15}s`}}>
                  <div className="shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                      {milestone.year}
                    </div>
                  </div>
                  <div className="card p-6 flex-1 hover-lift">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{milestone.title}</h3>
                    <p className="text-gray-600">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Kaushal School Furniture?</h2>
            <p className="text-lg text-gray-600">What sets us apart from the competition</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-8 hover-lift">
              <Award className="text-blue-600 mb-4" size={40} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Quality Assurance</h3>
              <p className="text-gray-600">ISO 9001:2015 certified manufacturing with rigorous quality checks at every stage</p>
            </div>
            <div className="card p-8 hover-lift">
              <Factory className="text-blue-600 mb-4" size={40} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Modern Facility</h3>
              <p className="text-gray-600">State-of-the-art manufacturing unit equipped with latest machinery and technology</p>
            </div>
            <div className="card p-8 hover-lift">
              <Users className="text-blue-600 mb-4" size={40} />
              <h3 className="text-xl font-bold text-gray-900 mb-3">Expert Team</h3>
              <p className="text-gray-600">Skilled professionals with decades of experience in furniture manufacturing</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Partner With Us?</h2>
          <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who trust Kaushal School Furniture for their furniture needs
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary bg-white text-blue-600 hover:bg-blue-50">
              Get in Touch
            </a>
            <a href="/products" className="btn-secondary border-white text-white hover:bg-white hover:text-blue-600">
              View Products
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
