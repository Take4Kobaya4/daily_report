import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import {
  type ReportRequest,
  ReportRequestSchema,
} from "@/external/dto/report.dto";

type Params = {
  defaultValues: ReportRequest;
  onSubmit: (values: ReportRequest) => void;
};

export function useReportForm({ defaultValues, onSubmit }: Params) {
  const form = useForm<ReportRequest>({
    resolver: zodResolver(ReportRequestSchema),
    defaultValues,
  });
  // React Compiler 有効時は watch() の結果がメモ化され更新されないことがあるため useWatch を使う
  const content = useWatch({ control: form.control, name: "content" });
  const [isPreview, setIsPreview] = useState(false);

  // cacheComponents では遷移元の画面が破棄されず state が保持される（React の Activity）。
  // 保存して戻ってきたときに前回の入力が残らないよう、画面を離れるときに初期化する
  const { reset } = form;
  useEffect(
    () => () => {
      reset();
      setIsPreview(false);
    },
    [reset],
  );

  return {
    register: form.register,
    errors: form.formState.errors,
    content,
    isPreview,
    togglePreview: () => setIsPreview((prev) => !prev),
    handleSubmit: form.handleSubmit(onSubmit),
  };
}
