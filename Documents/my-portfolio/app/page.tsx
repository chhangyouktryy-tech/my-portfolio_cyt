import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-12">
      
      {/* Hero Section WITH Profile Picture (.jpeg) */}
      <header className="bg-blue-900 text-white py-16 px-6 text-center">
        <div className="max-w-4xl mx-auto flex flex-col items-center">
          
          <div className="relative w-40 h-40 mb-6">
            <Image 
              src="/profile.jpeg" 
              alt="Chhangyouk Try Profile" 
              fill
              className="rounded-full object-cover border-4 border-white shadow-lg"
            />
          </div>

          <h1 className="text-5xl font-bold mb-4">Chhangyouk Try</h1>
          <p className="text-xl mb-6 max-w-2xl text-gray-200">
            Management Information Systems student at Paragon International University. 
            Passionate about web development and applying technical knowledge to collaborative environments.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 text-sm mb-8">
            <span className="bg-blue-800 px-3 py-1 rounded-full">📍 Phnom Penh City, Cambodia</span>
            <span className="bg-blue-800 px-3 py-1 rounded-full">📧 chhangyouktryy@gmail.com</span>
            <span className="bg-blue-800 px-3 py-1 rounded-full">📞 +855 77637638</span>
          </div>

          <a 
            href="/Chhangyouk_Try.pdf" 
            download="Chhangyouk_Try_CV.pdf"
            className="bg-white text-blue-900 font-bold py-3 px-8 rounded-full shadow-md hover:bg-gray-100 hover:scale-105 transition-all duration-200"
          >
            Download PDF Version
          </a>
        </div>
      </header>

      <main className="max-w-4xl mx-auto mt-12 px-6 space-y-16">
        
        {/* CV Picture Section */}
        <section>
          <h2 className="text-3xl font-bold border-b-2 border-blue-900 pb-2 mb-6">My Resume</h2>
          <div className="w-full border-4 border-gray-200 rounded-lg overflow-hidden shadow-xl bg-white p-2">
            <Image 
              src="/cv-pic.jpg" 
              alt="Chhangyouk Try CV"
              width={1000}
              height={1414} 
              className="w-full h-auto rounded"
            />
          </div>
        </section>

        {/* Featured Project */}
        <section>
          <h2 className="text-3xl font-bold border-b-2 border-blue-900 pb-2 mb-6">Featured Project</h2>
          <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
            <h3 className="text-xl font-bold mb-2">E-Invitation Platform</h3>
            <p className="text-gray-600 mb-4">A digital invitation web application built for seamless event coordination and management.</p>
            <a href="https://e-invitation-git-main-baksimkimlys-projects.vercel.app/" target="_blank" rel="noreferrer" className="text-blue-600 hover:underline font-semibold">
              View Live Project &rarr;
            </a>
          </div>
        </section>

        {/* Written Text: Experience & Achievements */}
        <section>
          <h2 className="text-3xl font-bold border-b-2 border-blue-900 pb-2 mb-6">Experience & Achievements</h2>
          <div className="space-y-6">
             <div>
              <h3 className="text-xl font-bold">Intern</h3>
              <p className="text-gray-600">RMA Cambodia | 2023</p>
            </div>
            <div>
              <h3 className="text-xl font-bold">Graphic Designer</h3>
              <p className="text-gray-600">Mission Possible Program, Paragon International University | Sep 2022 - Nov 2022</p>
            </div>
            <div>
              <h3 className="text-xl font-bold">First Place Winner</h3>
              <p className="text-gray-600">Mission Possible 2021 Competition | Sep 2021 - Nov 2021</p>
            </div>
          </div>
        </section>

        {/* Written Text: Education */}
        <section>
          <h2 className="text-3xl font-bold border-b-2 border-blue-900 pb-2 mb-6">Education</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-xl font-bold">Paragon International University</h3>
              <p className="text-gray-600">Management Information System (MIS) | 2021 - Present</p>
            </div>
            <div>
              <h3 className="text-xl font-bold">Australian Centre for Education (ACE)</h3>
              <p className="text-gray-600">Graduate General English Program | 2020 - 2022</p>
            </div>
            <div>
              <h3 className="text-xl font-bold">Kdey Tontem High School</h3>
              <p className="text-gray-600">Graduate Diploma | 2018 - 2021</p>
            </div>
          </div>
        </section>

        {/* Written Text: Skills */}
        <section>
          <h2 className="text-3xl font-bold border-b-2 border-blue-900 pb-2 mb-6">Skills</h2>
          <div className="flex flex-wrap gap-3">
            {['C++', 'Java', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'GitHub', 'VS Code', 'MS Office', 'Teamwork', 'Time Management'].map((skill) => (
              <span key={skill} className="bg-blue-100 text-blue-900 px-4 py-2 rounded-full text-sm font-semibold">
                {skill}
              </span>
            ))}
          </div>
        </section>

      </main>
    </div>
  );
}