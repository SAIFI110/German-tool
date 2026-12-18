import { SalaryAmountPage, salaryAmountMetadata } from "@/components/salary/SalaryAmountPage";

export const metadata = salaryAmountMetadata(2500);

export default function BruttoNetto2500EuroPage() {
  return <SalaryAmountPage amount={2500} />;
}
