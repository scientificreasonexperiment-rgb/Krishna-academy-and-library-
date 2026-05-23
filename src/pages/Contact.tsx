import { MapPin, Phone, Mail, Clock, Send, Facebook, Instagram, Youtube, MessageCircle, AlertCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';

type FormValues = {
  fullName: string;
  course: string;
  phone: string;
  email: string;
  message: string;
};

export default function Contact() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormValues>();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const onSubmit = (data: FormValues) => {
    console.log("Form Submitted:", data);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Helmet>
        <title>Contact & Admissions | Krishna Academy</title>
        <meta name="description" content="Get in touch with Krishna Academy & Library for admission inquiries. Find our address, phone number, and apply online." />
      </Helmet>

      {/* Hero Section */}
      <section className="bg-navy pt-24 pb-16 px-4 text-center border-b-[8px] border-orange relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="max-w-4xl mx-auto mt-8 relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Start Your Journey With Us
          </h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Our admissions team is here to guide you to the right course or library plan. Stop by for a campus tour or drop us a message below.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            
            {/* Contact Details (Left) */}
            <div className="lg:col-span-2 space-y-8">
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-orange opacity-5 rounded-bl-full"></div>
                <h3 className="text-2xl font-bold text-navy mb-8 font-heading">Get in Touch</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center shrink-0 border border-gray-100">
                      <MapPin className="h-5 w-5 text-orange" />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy mb-1">Campus Address</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">Sidhauli mahmoodabad chauraha,<br/>dinanath school</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center shrink-0 border border-gray-100">
                      <Phone className="h-5 w-5 text-orange" />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy mb-1">Phone Numbers</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">+91 63870 42789</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center shrink-0 border border-gray-100">
                      <Mail className="h-5 w-5 text-orange" />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy mb-1">Email Support</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">admissions@krishnaacademy.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center shrink-0 border border-gray-100">
                      <Clock className="h-5 w-5 text-orange" />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy mb-1">Office Hours</h4>
                      <p className="text-gray-600 text-sm leading-relaxed">Mon - Sat: 9:00 AM - 7:00 PM <br/> Sun: 10:00 AM - 2:00 PM</p>
                    </div>
                  </div>
                </div>

                {/* Social Media Links */}
                <div className="mt-10 pt-8 border-t border-gray-100">
                  <h4 className="font-bold text-navy mb-4">Connect on Socials</h4>
                  <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-full bg-navy flex items-center justify-center hover:bg-orange text-white transition-all transform hover:-translate-y-1 shadow-md shadow-navy/20">
                      <Facebook className="h-5 w-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-navy flex items-center justify-center hover:bg-orange text-white transition-all transform hover:-translate-y-1 shadow-md shadow-navy/20">
                      <Instagram className="h-5 w-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-navy flex items-center justify-center hover:bg-orange text-white transition-all transform hover:-translate-y-1 shadow-md shadow-navy/20">
                      <Youtube className="h-5 w-5" />
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center hover:bg-green-600 text-white transition-all transform hover:-translate-y-1 shadow-md shadow-green-500/20">
                      <MessageCircle className="h-5 w-5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Admission Form (Right) */}
            <div className="lg:col-span-3">
              <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-xl">
                <div className="mb-8">
                  <h3 className="text-3xl font-bold text-navy mb-2 font-heading">Apply for Admission</h3>
                  <p className="text-gray-500">Fill out this quick inquiry form and our counselors will get back to you within 24 hours.</p>
                </div>

                {isSubmitted ? (
                  <div className="bg-green-50 text-green-700 p-8 rounded-2xl flex flex-col items-center justify-center text-center border-2 border-green-100">
                    <Send className="h-12 w-12 text-green-500 mb-4" />
                    <h4 className="text-2xl font-bold mb-2">Message Sent Successfully!</h4>
                    <p>Thank you for reaching out. We will contact you on the provided phone number shortly.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                        <input 
                          {...register("fullName", { required: "Name is required" })}
                          type="text" 
                          className={`w-full bg-gray-50 border ${errors.fullName ? 'border-red-500 bg-red-50' : 'border-gray-200'} rounded-xl px-4 py-3 focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-colors`}
                          placeholder="Rahul Sharma"
                        />
                        {errors.fullName && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.fullName.message}</p>}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Class / Course</label>
                        <select 
                          {...register("course", { required: "Please select a course" })}
                          className={`w-full bg-gray-50 border ${errors.course ? 'border-red-500 bg-red-50' : 'border-gray-200'} rounded-xl px-4 py-3 focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-colors appearance-none cursor-pointer`}
                        >
                          <option value="">Select Option</option>
                          <option value="School Coaching">School Coaching (VI - X)</option>
                          <option value="Board Exams">Board Exams (XI - XII)</option>
                          <option value="Competitive">Competitive Exams (CUET/CA/SSC)</option>
                          <option value="Library">Library Membership</option>
                        </select>
                        {errors.course && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.course.message}</p>}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                        <input 
                          {...register("phone", { 
                            required: "Phone number is required",
                            pattern: { value: /^[0-9]{10}$/, message: "Enter valid 10-digit number" }
                          })}
                          type="tel" 
                          className={`w-full bg-gray-50 border ${errors.phone ? 'border-red-500 bg-red-50' : 'border-gray-200'} rounded-xl px-4 py-3 focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-colors`}
                          placeholder="+91 00000 00000"
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.phone.message}</p>}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                        <input 
                          {...register("email", { 
                            required: "Email is required",
                            pattern: { value: /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/, message: "Enter valid email" }
                          })}
                          type="email" 
                          className={`w-full bg-gray-50 border ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-200'} rounded-xl px-4 py-3 focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-colors`}
                          placeholder="rahul@example.com"
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.email.message}</p>}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">Your Message / Query</label>
                      <textarea 
                        {...register("message")}
                        rows={4}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-orange focus:ring-1 focus:ring-orange transition-colors resize-none"
                        placeholder="Tell us about, your targets, challenges or any specific questions..."
                      ></textarea>
                    </div>

                    <button type="submit" className="w-full bg-navy hover:bg-navy-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-navy/30 flex items-center justify-center gap-2 group">
                      Send Inquiry 
                      <Send className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                    
                    <p className="text-xs text-center text-gray-500 mt-4">
                      By submitting this form, you agree to receive follow-up communication from Krishna Academy.
                    </p>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Google Map Section */}
      <section className="bg-white border-t border-gray-100">
        <div className="w-full h-[500px] bg-gray-200 relative items-center justify-center flex overflow-hidden">
          {/* Aesthetic Map Placeholder */}
          <div className="absolute inset-0 bg-[url('https://maps.googleapis.com/maps/api/staticmap?center=New+Delhi&zoom=13&size=1920x500&scale=2&maptype=roadmap&style=feature:all|element:labels.text.fill|color:0x333333&style=feature:all|element:labels.text.stroke|color:0xffffff&style=feature:landscape|element:geometry|color:0xf5f5f5&style=feature:poi|element:geometry|color:0xeeeeee&style=feature:road.highway|element:geometry|color:0xf8c967&style=feature:road.arterial|element:geometry|color:0xffffff&style=feature:road.local|element:geometry|color:0xffffff&style=feature:water|element:geometry|color:0xc9c9c9')] bg-cover bg-center opacity-60"></div>
          
          <div className="relative z-10 bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl text-center max-w-sm border border-gray-100">
            <div className="w-16 h-16 bg-navy rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-lg">
              <MapPin className="h-6 w-6 text-orange" />
            </div>
            <h3 className="font-bold text-navy text-xl mb-2 font-heading">Krishna Academy</h3>
            <p className="text-gray-600 text-sm mb-6">Sidhauli mahmoodabad chauraha dinanath school</p>
            <a href="#" className="bg-orange hover:bg-orange-hover text-white px-6 py-2 rounded-full font-bold transition-all inline-block shadow-md">
              Open in Google Maps
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}

