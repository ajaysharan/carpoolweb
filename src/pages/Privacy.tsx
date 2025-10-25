import React, { useEffect, useState } from "react";
import { useHero } from "../context/HeroContext";
import AxiosHelper from "../helper/AxiosHelper";

interface CmsPageData {
  title?: string;
  cmsContent: {
    content: string;
    title: string;
  };
}
const Privacy: React.FC = () => {
  const { setHeroContent } = useHero();
  const [pageData, setPageData] = useState<CmsPageData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    setHeroContent({
      heading: "Privacy Policy",
      subtitle:
        "Your privacy is important to us. Learn how we collect, use, and protect your information.",
    });
  });

  const PrivacyPolicy = async () => {
    try {
      const dataid = "privacy-policy";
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
    PrivacyPolicy();
  }, []);
  return (
    <>
      {/* Privacy Content Section */}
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
      {!loading && !error && (
        <section className=" pb-10 bg-white">          
            <div
             className="container-custom max-w-4xl mx-auto space-y-10 text-gray-700 text-lg"
              dangerouslySetInnerHTML={{
                __html: pageData?.cmsContent?.content || "",
              }}
            >              
            </div>
        </section>
      )}
    </>
  );
};

export default Privacy;
