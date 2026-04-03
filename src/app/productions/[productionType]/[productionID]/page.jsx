import { fetchSpecificMovie } from "@/services/BackgroundService";
import Description from "./Description";
import Background from "./Background";
import Suggestions from "./Suggestions";
import Details from "./Details";

export async function generateMetadata({ params }) {
    const data = await fetchSpecificMovie(params.productionID, params.productionType);
    const title = data.title || data.name;
    return {
        title: `${title} | richiTrailers`,
        description: data.overview,
        openGraph: {
            title: `${title} | richiTrailers`,
            description: data.overview,
            images: data.poster_path
                ? [`https://image.tmdb.org/t/p/w500${data.poster_path}`]
                : [],
        },
    };
}

async function ProductionPage({ params }) {
    const data = await fetchSpecificMovie(params.productionID, params.productionType)
    const backgroundURL = data.backdrop_path || data.poster_path;
    
  return (
    <div className='flex flex-col'>
      <Background backgroundURL={backgroundURL} />
      <Description data={data} params={params} />
      <Details data={data} />
      <Suggestions params={params} />
    </div>
  );
}

export default ProductionPage;
