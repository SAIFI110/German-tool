import { SalaryAmountPage, salaryAmountMetadata } from "@/components/salary/SalaryAmountPage";

export const metadata = salaryAmountMetadata(3000);

export default function BruttoNetto3000EuroPage() {
  return <SalaryAmountPage amount={3000} />;
}
