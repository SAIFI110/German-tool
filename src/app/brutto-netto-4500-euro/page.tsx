import { SalaryAmountPage, salaryAmountMetadata } from "@/components/salary/SalaryAmountPage";

export const metadata = salaryAmountMetadata(4500);

export default function BruttoNetto4500EuroPage() {
  return <SalaryAmountPage amount={4500} />;
}
