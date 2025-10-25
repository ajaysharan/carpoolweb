import React, { useEffect, useState } from 'react';
import { Shield, Users, Bell, CheckCircle } from 'lucide-react';
import { useHero } from '../context/HeroContext';
import AxiosHelper from '../helper/AxiosHelper';

interface CmsPageData {
  title?: string;
  cmsContent: {
    content: string;
    title: string;
  };
}
const Safety: React.FC = () => {
    const [pageData, setPageData] = useState<CmsPageData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
  const { setHeroContent } = useHero();
  useEffect(() => {
    setHeroContent({
      heading: 'Your Safety is Our Top Priority',
      subtitle: 'We\'ve implemented comprehensive safety measures to ensure every journey is secure and comfortable.',
    });
  });
  
  const safetyPage = async () => {
    try {
      const dataid = 'safety-guidelines';
      const data = await AxiosHelper.getData(`cms-pageData/${dataid}`);
      if (data?.status) {
        console.log(data.data)
        setPageData(data.data);
        setError(null);
      } else {
        setError('Failed to fetch page data.');
      }
    } catch (error: any) {
      setError('An error occurred while fetching the page.');
      console.error("ERROR WHILE FETCHING DETAILS: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    safetyPage();
  }, []);

  const safetyFeatures = [
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Verified Profiles",
      description: "Every user undergoes a thorough verification process before joining our platform."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Community Trust",
      description: "Our rating system helps maintain high standards and builds trust within the community."
    },
    {
      icon: <Bell className="w-8 h-8 text-primary" />,
      title: "24/7 Support",
      description: "Our dedicated support team is always available to assist you with any concerns."
    },
    {
      icon: <CheckCircle className="w-8 h-8 text-primary" />,
      title: "Secure Platform",
      description: "State-of-the-art encryption and security measures protect your personal information."
    }
  ];

  return (
    <>
      {/* Safety Features */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {safetyFeatures.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Guidelines */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary"></div>
        </div>
      )}

      {error && (
        <div className="text-center py-10 text-red-600 font-semibold">{error}</div>
      )}

      {!loading && !error && (
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-center">Safety Guidelines</h2>
            <div className="space-y-6">
              <div className="p-6 rounded-lg bg-primary/5 border border-primary/10">

              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">{ pageData?.cmsContent?.title || "Our Story" }</h2>
                <div className="prose max-w-none">
                  <p
                    className="text-lg text-gray-600 mb-6"
                    dangerouslySetInnerHTML={{ __html: pageData?.cmsContent?.content || '' }}
                  ></p>
                </div>
              </div>
                {/* <h3 className="text-xl font-semibold mb-2">Before Your Ride</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Verify your driver's identity and vehicle details</li>
                  <li>Share your ride details with trusted contacts</li>
                  <li>Check the driver's rating and reviews</li>
                  <li>Ensure the vehicle matches the description provided</li>
                </ul> */}
              </div>

              {/* <div className="p-6 rounded-lg bg-primary/5 border border-primary/10">
                <h3 className="text-xl font-semibold mb-2">During Your Ride</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Follow the route on your app</li>
                  <li>Keep in touch with your emergency contacts</li>
                  <li>Use our in-app emergency assistance if needed</li>
                  <li>Maintain appropriate behavior and respect</li>
                </ul>
              </div>

              <div className="p-6 rounded-lg bg-primary/5 border border-primary/10">
                <h3 className="text-xl font-semibold mb-2">After Your Ride</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-600">
                  <li>Rate your experience</li>
                  <li>Report any concerns immediately</li>
                  <li>Provide detailed feedback when necessary</li>
                  <li>Check your belongings before leaving</li>
                </ul>
              </div> */}
            </div>
          </div>
        </div>
      </section>
      )}
      {/* Emergency Contact */}
      <section className="py-16 bg-gradient-to-t from-primary/10 to-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">24/7 Emergency Support</h2>
            <p className="text-lg text-gray-600 mb-8">
              Our dedicated support team is always here to help you with any safety concerns.
            </p>
            <div className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary-dark transition-colors">
              Emergency Hotline: 1-800-SAFE-RIDE
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Safety;