import Head from 'next/head';
import Link from 'next/link';

export default function CoachRegisterStep4() {
 return (
 <div>
 <Head>
 <title>Register as Coach - Step 4 - TeamUp India</title>
 <meta name="description" content="Register as a coach on TeamUp India - Step 4: Fees & Availability" />
 </Head>

 {/* Coach Registration Hero */}
 <section className="py-20 px-6 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
 <div className="max-w-4xl mx-auto text-center">
 <h1 className="text-4xl font-bold mb-6">Become a Verified Coach</h1>
 <p className="text-xl text-gray-300">Join our verified coach network and grow your business</p>
 </div>
 </section>

 {/* Coach Registration Form */}
 <section className="py-16 px-6 bg-white">
 <div className="max-w-4xl mx-auto">
 <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
 <div className="mb-8">
 <div className="flex items-center justify-center">
 <div className="text-4xl mr-4">👨‍🏫</div>
 <h2 className="text-2xl font-bold text-gray-800">Coach Registration</h2>
 </div>
 <p className="text-center text-gray-600 mt-2">Complete the form to register as a verified coach</p>
 </div>
 
 <div className="mb-6">
 <div className="flex justify-center">
 <div className="flex space-x-2">
 <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">1</div>
 <div className="w-1 h-1 rounded-full bg-blue-500 self-center"></div>
 <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">2</div>
 <div className="w-1 h-1 rounded-full bg-blue-500 self-center"></div>
 <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">3</div>
 <div className="w-1 h-1 rounded-full bg-blue-500 self-center"></div>
 <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center">4</div>
 <div className="w-1 h-1 rounded-full bg-gray-300 self-center"></div>
 <div className="w-8 h-8 rounded-full bg-gray-300 text-white flex items-center justify-center">5</div>
 </div>
 </div>
 <p className="text-center text-gray-600 text-sm mt-2">Step 4 of 5: Fees & Availability</p>
 </div>
 
 <form className="space-y-6">
 <div>
 <label htmlFor="fee" className="block text-gray-700 font-medium mb-2">Fee per Session () *</label>
 <div className="relative">
 <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500"></span>
 <input 
 type="number" 
 id="fee" 
 className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" 
 placeholder="0"
 />
 </div>
 <p className="text-gray-500 text-sm mt-1">Set your coaching fee per session</p>
 </div>
 
 <div>
 <label className="block text-gray-700 font-medium mb-2">Preferred Working Days *</label>
 <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
 {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
 <div key={day} className="flex items-center">
 <input 
 type="checkbox" 
 id={day.toLowerCase()} 
 className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" 
 />
 <label htmlFor={day.toLowerCase()} className="ml-2 text-gray-700">{day}</label>
 </div>
 ))}
 </div>
 </div>
 
 <div>
 <label className="block text-gray-700 font-medium mb-2">Time Slots *</label>
 <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
 {['6:00 AM - 9:00 AM', '9:00 AM - 12:00 PM', '12:00 PM - 3:00 PM', '3:00 PM - 6:00 PM', '6:00 PM - 9:00 PM', '9:00 PM - 12:00 AM'].map((time, index) => (
 <div key={index} className="flex items-center">
 <input 
 type="checkbox" 
 id={`time-${index}`} 
 className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500" 
 />
 <label htmlFor={`time-${index}`} className="ml-2 text-gray-700">{time}</label>
 </div>
 ))}
 </div>
 </div>
 
 <div>
 <label htmlFor="maxSessions" className="block text-gray-700 font-medium mb-2">Max Sessions per Day *</label>
 <select 
 id="maxSessions" 
 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
 >
 <option value="">Select maximum sessions</option>
 <option value="1">1 session</option>
 <option value="2">2 sessions</option>
 <option value="3">3 sessions</option>
 <option value="4">4 sessions</option>
 <option value="5">5 sessions</option>
 <option value="6">6 sessions</option>
 </select>
 </div>
 
 <div className="flex justify-between">
 <Link href="/register/coach/step3" className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition duration-300">
 Back to Step 3
 </Link>
 <Link href="/register/coach/step5" className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg transition duration-300">
 Continue to Step 5
 </Link>
 </div>
 </form>
 </div>
 </div>
 </section>

 {/* Benefits for Coaches */}
 <section className="py-16 px-6 bg-gray-50">
 <div className="max-w-7xl mx-auto">
 <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">Why Register as a Coach?</h2>
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
 <div className="bg-white p-6 rounded-lg shadow-sm text-center">
 <div className="text-4xl mb-4">💰</div>
 <h3 className="text-xl font-semibold mb-3 text-gray-800">Earning Opportunities</h3>
 <p className="text-gray-600">Earn through bookings and grow your coaching business.</p>
 </div>
 <div className="bg-white p-6 rounded-lg shadow-sm text-center">
 <div className="text-4xl mb-4">🏆</div>
 <h3 className="text-xl font-semibold mb-3 text-gray-800">Verified Status</h3>
 <p className="text-gray-600">Get verified status to build trust with players.</p>
 </div>
 <div className="bg-white p-6 rounded-lg shadow-sm text-center">
 <div className="text-4xl mb-4">📊</div>
 <h3 className="text-xl font-semibold mb-3 text-gray-800">Analytics</h3>
 <p className="text-gray-600">Track your bookings, earnings, and performance.</p>
 </div>
 <div className="bg-white p-6 rounded-lg shadow-sm text-center">
 <div className="text-4xl mb-4">👥</div>
 <h3 className="text-xl font-semibold mb-3 text-gray-800">Community</h3>
 <p className="text-gray-600">Connect with players and other coaches.</p>
 </div>
 </div>
 </div>
 </section>
 </div>
 );
}