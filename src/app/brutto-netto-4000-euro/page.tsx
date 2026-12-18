import { SalaryAmountPage, salaryAmountMetadata } from "@/components/salary/SalaryAmountPage";

export const metadata = salaryAmountMetadata(4000);

export default function BruttoNetto4000EuroPage() {
  return <SalaryAmountPage amount={4000} />;
}
