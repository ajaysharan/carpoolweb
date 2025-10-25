import React, { useEffect, useState } from 'react';
import { Users, Globe, Heart, Shield } from 'lucide-react';
import { useHero } from '../context/HeroContext';
import AxiosHelper from '../helper/AxiosHelper';

interface CmsPageData {
  title?: string;
  cmsContent: {
    content: string;
    title: string;
  };
}

const About: React.FC = () => {
  const [pageData, setPageData] = useState<CmsPageData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const { setHeroContent } = useHero();

  useEffect(() => {
    setHeroContent({
      heading: 'Transforming City-to-City Travel',
      subtitle: 'We\'re on a mission to make intercity travel more accessible, sustainable, and community-driven.',
    });
  }, [setHeroContent]);

  const fetchAboutPage = async () => {
    try {
      const dataid = 'about-us';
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
    fetchAboutPage();
  }, []);

  return (
    <>
      {/* Optionally display CMS content here */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary"></div>
        </div>
      )}

      {error && (
        <div className="text-center py-10 text-red-600 font-semibold">{error}</div>
      )}

      {!loading && !error && (
        <>
          {/* Values Section */}
          <section className="py-16 bg-white">
            <div className="container-custom">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <ValueCard icon={<Users className="w-8 h-8 text-primary" />} title="Community First" description="Building connections between travelers and creating lasting relationships." bg="bg-primary/10" />
                <ValueCard icon={<Globe className="w-8 h-8 text-accent" />} title="Sustainability" description="Reducing carbon footprint through shared travel and eco-friendly practices." bg="bg-accent/10" />
                <ValueCard icon={<Heart className="w-8 h-8 text-success" />} title="Trust & Safety" description="Ensuring secure and comfortable journeys for all our users." bg="bg-success/10" />
                <ValueCard icon={<Shield className="w-8 h-8 text-warning" />} title="Innovation" description="Continuously improving our platform with cutting-edge technology." bg="bg-warning/10" />
              </div>
            </div>
          </section>

          {/* Story Section */}
          <section className="py-16 bg-gray-50">
            <div className="container-custom">
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">{ pageData?.cmsContent?.title || "Our Story" }</h2>
                <div className="prose max-w-none">
                  <p
                    className="text-lg text-gray-600 mb-6"
                    dangerouslySetInnerHTML={{ __html: pageData?.cmsContent?.content || '' }}
                  ></p>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
};

const ValueCard = ({ icon, title, description, bg }: { icon: React.ReactNode; title: string; description: string; bg: string }) => (
  <div className="text-center">
    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${bg} mb-6`}>
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-4">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

export default About;
