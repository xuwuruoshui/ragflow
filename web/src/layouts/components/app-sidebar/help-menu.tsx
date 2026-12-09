import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Domain } from '@/constants/common';
import { useFetchSystemVersion } from '@/hooks/use-user-setting-request';
import { LucideInfo } from 'lucide-react';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';

/** 在侧边栏展示当前部署的版本信息。 */
export function HelpMenu() {
  const { t } = useTranslation();
  const { version, fetchSystemVersion } = useFetchSystemVersion();

  // 1. 自托管部署从当前服务获取实际版本。
  useEffect(() => {
    if (location.host !== Domain) {
      fetchSystemVersion();
    }
  }, [fetchSystemVersion]);

  // 2. 拿到版本后再展示入口，避免出现空菜单。
  if (!version) return null;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon-sm"
          aria-label={t('sidebar.version')}
          title={t('sidebar.version')}
          className="shrink-0"
        >
          <LucideInfo className="size-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="right"
        align="end"
        sideOffset={12}
        className="w-60 p-2"
      >
        <DropdownMenuLabel className="flex items-center justify-between gap-2 text-sm font-normal text-text-secondary">
          <span className="shrink-0">{t('sidebar.version')}</span>
          <span className="min-w-0 truncate" title={version}>
            {version}
          </span>
        </DropdownMenuLabel>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
