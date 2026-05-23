import { BookOpen, Calendar, Clock, DollarSign, Target, Gift, ChevronDown, CheckCircle2, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';

export default function Courses() {
  const [openSyllabus, setOpenSyllabus] = useState<number | null>(0);

  const courses = [
    {
      title: "School Coaching (VI - X)",
      badge: "Most Popular",
      subjects: "Maths, Science, English, Social Studies",
      duration: "1 Year Academic Session",
      timing: "Evening Batches (4 PM - 7 PM)",
      methodology: "Interactive teaching, Weekly practicals",
      fee: "₹1,500/month",
      color: "bg-blue-500"
    },
    {
      title: "Board Exam Preparation (XI - XII)",
      badge: "Results Driven",
      subjects: "Physics, Chemistry, Maths, Accountancy, Economics",
      duration: "1 Year (Intensive)",
      timing: "Morning & Evening Batches",
      methodology: "Concept clarity, PyQs, 3-tier mock tests",
      fee: "₹2,500/month",
      color: "bg-orange"
    },
    {
      title: "Foundation Courses",
      badge: "Early Start",
      subjects: "Advanced Maths & General Sciences",
      duration: "6 Months Crash / 1 Year",
      timing: "Weekends & Evening",
      methodology: "Olympiad focused, High-level problem solving",
      fee: "₹2,000/month",
      color: "bg-purple-500"
    },
    {
      title: "Competitive Exams",
      badge: "Targeted",
      subjects: "CUET, SSC Basics, CA Foundation",
      duration: "Varies by Exam",
      timing: "Flexible (Morning/Evening)",
      methodology: "Speed tricks, Reasoning, Extensive mocks",
      fee: "From ₹3,000/course",
      color: "bg-green-500"
    }
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <Helmet>
        <title>Our Courses & Coaching | Krishna Academy</title>
        <meta name="description" content="Explore our structured coaching programs for school students, board exam preparation, and competitive exams. Affordable fees and expert faculty." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-navy to-[#15345E] pt-24 pb-20 px-4 text-center border-b border-navy">
        <div className="max-w-4xl mx-auto mt-8">
          <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
            Paving the path to <span className="text-orange">Academic Excellence</span>.
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-10">
            Expert-led coaching programs designed to build strong foundations and guarantee results across all major boards and competitive exams.
          </p>
          <a href="#explore-courses" className="inline-flex items-center gap-2 bg-orange hover:bg-orange-hover text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg hover:-translate-y-1">
            Explore Our Courses <ChevronDown className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Courses Section */}
      <section id="explore-courses" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8">
          {courses.map((course, idx) => (
            <div key={idx} className={`bg-white border-t-4 border-t-navy rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all relative overflow-hidden group`}>
              <div className={`absolute top-0 right-0 w-32 h-32 ${course.color} opacity-5 rounded-bl-full group-hover:scale-110 transition-transform`}></div>
              
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${course.color} text-white mb-6`}>
                {course.badge}
              </span>
              
              <h3 className="text-2xl font-bold text-navy mb-6 font-heading">{course.title}</h3>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <BookOpen className="h-5 w-5 text-orange shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Subjects Covered</p>
                    <p className="text-navy font-semibold">{course.subjects}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="h-5 w-5 text-orange shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Duration</p>
                    <p className="text-navy font-semibold">{course.duration}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-orange shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Batch Timing</p>
                    <p className="text-navy font-semibold">{course.timing}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Target className="h-5 w-5 text-orange shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Methodology</p>
                    <p className="text-navy font-semibold">{course.methodology}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                <div className="flex items-center gap-1.5">
                  <DollarSign className="h-5 w-5 text-gray-400" />
                  <span className="text-xl font-bold text-navy">{course.fee}</span>
                </div>
                <button className="text-orange font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                  Enroll Now <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Batch Schedule Section (Timetable Layout) */}
      <section className="py-24 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-navy">Weekly Batch Schedule</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">We offer flexible timings to suit both regular school-going students and full-time aspirants.</p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-gray-100 shadow-sm">
            <table className="w-full min-w-[800px] text-left border-collapse">
              <thead>
                <tr className="bg-navy text-white text-sm uppercase tracking-wider">
                  <th className="p-4 font-semibold w-1/4">Batch / Timing</th>
                  <th className="p-4 font-semibold w-1/4">Category</th>
                  <th className="p-4 font-semibold w-1/4">Key Subjects</th>
                  <th className="p-4 font-semibold w-1/4">Days</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-semibold">Morning (8 AM - 12 PM)</td>
                  <td className="p-4">CA Foundation / Droppers</td>
                  <td className="p-4">Accounts, Economics, LR</td>
                  <td className="p-4">Mon - Sat</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-gray-50/50">
                  <td className="p-4 font-semibold">Evening 1 (4 PM - 6 PM)</td>
                  <td className="p-4">Class VI - VIII</td>
                  <td className="p-4">Maths, Science</td>
                  <td className="p-4">Mon, Wed, Fri</td>
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="p-4 font-semibold">Evening 2 (5 PM - 8 PM)</td>
                  <td className="p-4">Class IX - X</td>
                  <td className="p-4">Maths, Science, English</td>
                  <td className="p-4">Tue, Thu, Sat</td>
                </tr>
                <tr className="hover:bg-gray-50 bg-gray-50/50">
                  <td className="p-4 font-semibold">Late Evening (6 PM - 9 PM)</td>
                  <td className="p-4">Class XI - XII (Boards)</td>
                  <td className="p-4">Physics, Chem, Maths / Comm.</td>
                  <td className="p-4">Mon - Sat</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Syllabus & Curriculum (Accordion) */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-extrabold text-navy">Detailed Syllabus Structure</h2>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {[
              { title: "Mathematics (Class X Board)", content: "Real Numbers, Polynomials, Linear Equations, Quadratic Equations, A.P., Triangles, Coordinate Geometry, Trigonometry, Circles, Surface Areas and Volumes, Statistics, Probability. Includes weekly NCERT focus and monthly RD Sharma revision." },
              { title: "Science Fundamentals (Physics & Chem)", content: "Light, Electricity, Magnetic Effects, Chemical Reactions, Acids Bases Salts, Metals and Non-Metals, Carbon and its Compounds. Practical experiments demonstrated monthly." },
              { title: "Commerce Stream (Class XII)", content: "Comprehensive coverage of Accountancy (Partnership, Company Accounts, Cash Flow), Economics (Macro and Indian Economic Development), and Business Studies. Extensive mock board exams in December and January." },
              { title: "Competitive Aptitude", content: "Quantitative Aptitude, Logical Reasoning, Data Interpretation, Verbal Ability. Speed building techniques and daily 30-minute pyq solving sessions integrated." }
            ].map((item, idx) => (
              <div key={idx} className="border-b border-gray-100 last:border-0">
                <button 
                  onClick={() => setOpenSyllabus(openSyllabus === idx ? null : idx)}
                  className="w-full text-left px-6 py-5 focus:outline-none flex justify-between items-center bg-white hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-navy text-lg">{item.title}</span>
                  <ChevronDown className={`h-5 w-5 text-orange transition-transform duration-300 ${openSyllabus === idx ? 'rotate-180' : ''}`} />
                </button>
                <div 
                  className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openSyllabus === idx ? 'max-h-96 pb-6 opacity-100' : 'max-h-0 opacity-0'}`}
                >
                  <p className="text-gray-600 leading-relaxed">{item.content}</p>
                  <button className="mt-4 text-sm font-semibold text-orange flex items-center gap-1 hover:underline">
                    Download Full PDF <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Offers & Scholarships */}
      <section className="py-24 bg-gradient-to-r from-navy to-[#15345E] text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-heading font-extrabold mb-6">Unlock Scholarships & <span className="text-orange">Special Offers</span></h2>
              <p className="text-gray-300 text-lg mb-8">We believe that quality education should be accessible. Explore our current offers, early-bird discounts, and talent-based scholarships.</p>
              
              <ul className="space-y-4">
                <li className="flex gap-3">
                  <CheckCircle2 className="h-6 w-6 text-orange shrink-0" />
                  <span className="font-medium">Up to 50% Scholarship based on our entrance test score.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="h-6 w-6 text-orange shrink-0" />
                  <span className="font-medium">Siblings Discount: 10% flat off on the second enrollment.</span>
                </li>
                <li className="flex gap-3">
                  <CheckCircle2 className="h-6 w-6 text-orange shrink-0" />
                  <span className="font-medium">Library Combo Offer: Add AC Library access for just ₹500/month.</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-orange to-[#e67d2b] rounded-3xl p-8 text-center shadow-2xl relative">
              <Gift className="h-16 w-16 text-white/80 mx-auto mb-4" />
              <h3 className="text-3xl font-bold font-heading mb-2">Refer & Earn</h3>
              <p className="text-white/90 mb-6 font-medium">Refer a friend to Krishna Academy and both of you receive a ₹1000 fee waiver on your next month!</p>
              <button className="bg-white text-orange hover:bg-gray-100 px-8 py-3 rounded-xl font-bold w-full transition-colors shadow-lg">
                Get Referral Code
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

