import React, { useEffect, useState } from "react";
import { ShieldCheck, ScrollText, UserCheck, Mail } from "lucide-react";
import { useHero } from "../context/HeroContext";
import AxiosHelper from "../helper/AxiosHelper";

const Terms: React.FC = () => {
  const { setHeroContent } = useHero();
  const [pageData, setPageData] = useState<CmsPageData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    setHeroContent({
      heading: "Terms & Conditions",
      subtitle:
        "Understand your rights, responsibilities, and how we work to keep your journey safe.",
    });
  });
  interface CmsPageData {
    title?: string;
    cmsContent: {
      content: string;
      title: string;
    };
    
  }
  const TreamsAndCondition = async () => {
    try {
      const dataid = "terms-and-conditions";
      const data = await AxiosHelper.getData(`cms-pageData/${dataid}`);
      if (data?.status) {
        console.log(data.data);
        setPageData(data.data);
        setError(null);
      } else {
        setError("Failed to fetch page data.");
      }
    } catch (error: any) {
      setError("An error occurred while fetching the page.");
      console.error("ERROR WHILE FETCHING DETAILS: ", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    TreamsAndCondition();
  }, []);
  return (
    <>
      {loading && (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-primary"></div>
        </div>
      )}
      {error && (
        <div className="text-center py-10 text-red-600 font-semibold">
          {error}
        </div>
      )}

      <section className="py-10 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <UserCheck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">User Agreement</h3>
              <p className="text-gray-600 text-sm">
                Clear guidelines for riders and drivers using RideShare.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-success/10 mb-4">
                <ShieldCheck className="w-8 h-8 text-success" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Data Protection</h3>
              <p className="text-gray-600 text-sm">
                Your privacy is our top priority. Read how we protect your info.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-4">
                <ScrollText className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Policy Changes</h3>
              <p className="text-gray-600 text-sm">
                We keep things transparent — here's how we update our terms.
              </p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-warning/10 mb-4">
                <Mail className="w-8 h-8 text-warning" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Contact Support</h3>
              <p className="text-gray-600 text-sm">
                Have questions? Reach out anytime via support channels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Terms Details Section */}
      {!loading && !error && (
        <section className="py-10 bg-gray-50">
          <div className="container-custom max-w-4xl mx-auto space-y-10">
            {/* <div>
              <h2 className="text-2xl font-bold text-primary mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-700 leading-relaxed text-base">
                By accessing or using RideShare, you agree to these Terms &
                Conditions. If you do not agree, you may not use the service.
              </p>
            </div>     */}
            <div
             className="container-custom max-w-4xl mx-auto  space-y-10 text-gray-700 text-lg"
              dangerouslySetInnerHTML={{
                __html: pageData?.cmsContent?.content || "",
              }}
            >              
            </div>  

          </div>
        </section>
      )}
    </>
  );
};

export default Terms;
