import DepositService from "@/services/admin/DepositService";
import { useQuery } from "react-query";

const useGetCountAllDepositHistory = ({ userId = "" }) => {
  const { data, isLoading, isError, error, isFetching, refetch } = useQuery({
    queryKey: ["countAllDepositHistory", { userId }],
    queryFn: async () => {
      const res = await DepositService.getCountAllDepositHistory({ userId });
      return res.data.data.count;
    },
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
export default useGetCountAllDepositHistory;

