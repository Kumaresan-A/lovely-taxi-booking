import DynamicPageComponent from "@/components/DynamicPages";
import { mapDynamicRoutes } from "../../../lib/helpers/dynamicPage.helpers";

export const generateStaticParams = async () => {
  const paths = mapDynamicRoutes();

  return paths;
};

const DynamicPage = ({ params }: { params: { slug: string } }) => {
  return <DynamicPageComponent slug={params.slug} />;
};

export default DynamicPage;
