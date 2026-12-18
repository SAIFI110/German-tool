import { SalaryAmountPage, salaryAmountMetadata } from "@/components/salary/SalaryAmountPage";

export const metadata = salaryAmountMetadata(3500);

export default function BruttoNetto3500EuroPage() {
  return <SalaryAmountPage amount={3500} />;
}
