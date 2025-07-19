import React, { useState } from "react";
import { PaginationProps, TransactionProps } from "../../Lib/types";
import { usePerformRequest } from "../../Lib/usePerformRequest";
import { PaginatedResponse } from "../../Lib/responses";
import { Endpoints } from "../../Lib/endpoints";

const Transactions: React.FC = () => {
  const [pagination, setPagination] = useState<PaginationProps>({
    limit: 20,
    page: 1,
  });
  const {
    data: transactions,
    isLoading: isLoadingTransactions,
    reloadData: reloadTransactions,
  } = usePerformRequest<PaginatedResponse<TransactionProps[]>>({
    method: Endpoints.GetTransactions(pagination.page, pagination.limit).method,
    route: Endpoints.GetTransactions(pagination.page, pagination.limit).route,
  });

  return <div>Transactions</div>;
};

export default Transactions;
