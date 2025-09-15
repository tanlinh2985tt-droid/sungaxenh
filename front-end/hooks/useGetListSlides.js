import SlideService from "@/services/SlideService";
import { useQuery } from "@tanstack/react-query";

const useGetListSlides = () => {
  const { data, isLoading, isError, error, isFetching, refetch } = useQuery({
    queryKey: ["getListSlides"],
    queryFn: async () => {
      const res = await SlideService.getListSlides();
      return res.data.results;
    },
    staleTime: Infinity,
  });

  return {
    data,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  };
};
export default useGetListSlides;
