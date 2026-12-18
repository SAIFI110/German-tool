import { SalaryAmountPage, salaryAmountMetadata } from "@/components/salary/SalaryAmountPage";

export const metadata = salaryAmountMetadata(5000);

export default function BruttoNetto5000EuroPage() {
  return <SalaryAmountPage amount={5000} />;
}
