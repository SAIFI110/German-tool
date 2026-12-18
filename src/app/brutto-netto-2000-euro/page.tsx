import { SalaryAmountPage, salaryAmountMetadata } from "@/components/salary/SalaryAmountPage";

export const metadata = salaryAmountMetadata(2000);

export default function BruttoNetto2000EuroPage() {
  return <SalaryAmountPage amount={2000} />;
}
