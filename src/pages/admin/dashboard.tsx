/**
 * 範例頁：儀表板
 * 示範設計系統元件：PageHeader、StatCard、StatusTag
 * 對應 stories：design-system/components/{PageHeader,StatCard,StatusTag}.stories.tsx
 */
import {
  CheckCircleOutlined,
  LoginOutlined,
  PauseCircleOutlined,
  TeamOutlined,
  UserAddOutlined,
} from '@ant-design/icons';
import { request, useRequest } from '@umijs/max';
import { Card, List, Progress, Space, Typography } from 'antd';
import { PageHeader, StatCard, StatusTag } from '@/design-system';

const { Text, Paragraph } = Typography;

interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  inactiveUsers: number;
  byRole: { admin: number; editor: number; viewer: number };
  byDepartment: Record<string, number>;
  loginsToday: number;
  loginsLast7Days: number;
  newThisMonth: number;
  trends: { totalUsers: number; activeUsers: number; loginsLast7Days: number };
}

interface AuditLog {
  id: string;
  ts: string;
  actor: string;
  action: string;
  target: string;
  status: 'success' | 'warning' | 'error';
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
}

async function fetchStats(): Promise<DashboardStats> {
  const res = await request<ApiResponse<DashboardStats>>('/api/dashboard/stats');
  return res.data;
}

async function fetchLogs(): Promise<AuditLog[]> {
  const res = await request<ApiResponse<AuditLog[]>>('/api/audit-logs?limit=10');
  return res.data;
}

export default function DashboardPage() {
  const { data: stats, loading: statsLoading } = useRequest(fetchStats);
  const { data: logs, loading: logsLoading } = useRequest(fetchLogs);

  const totalDept = stats
    ? Object.values(stats.byDepartment).reduce((a, b) => a + b, 0)
    : 0;

  return (
    <>
      <PageHeader
        title="儀表板"
        subtitle="系統概覽"
        breadcrumbs={[{ label: '系統管理' }, { label: '儀表板' }]}
      />

      {/* KPI 卡 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          marginBottom: 16,
        }}
      >
        <StatCard
          label="總使用者"
          value={stats?.totalUsers ?? 0}
          suffix="人"
          icon={<TeamOutlined />}
          trend={stats?.trends.totalUsers}
          loading={statsLoading}
        />
        <StatCard
          label="啟用中"
          value={stats?.activeUsers ?? 0}
          suffix="人"
          icon={<CheckCircleOutlined />}
          trend={stats?.trends.activeUsers}
          loading={statsLoading}
        />
        <StatCard
          label="近 7 日登入次數"
          value={stats?.loginsLast7Days ?? 0}
          icon={<LoginOutlined />}
          trend={stats?.trends.loginsLast7Days}
          trendLabel="較前 7 日"
          loading={statsLoading}
        />
        <StatCard
          label="本月新增"
          value={stats?.newThisMonth ?? 0}
          suffix="位"
          icon={<UserAddOutlined />}
          loading={statsLoading}
        />
        <StatCard
          label="已停用"
          value={stats?.inactiveUsers ?? 0}
          suffix="位"
          icon={<PauseCircleOutlined />}
          loading={statsLoading}
        />
      </div>

      {/* 兩欄：角色分布 / 近期活動 */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(280px, 1fr) minmax(360px, 1.5fr)',
          gap: 16,
        }}
      >
        <Card title="部門人數分布" loading={statsLoading}>
          {stats &&
            Object.entries(stats.byDepartment)
              .sort(([, a], [, b]) => b - a)
              .map(([dept, n]) => (
                <div
                  key={dept}
                  style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}
                >
                  <div style={{ width: 100, fontSize: 13 }}>{dept}</div>
                  <Progress
                    percent={Math.round((n / totalDept) * 100)}
                    size="small"
                    style={{ flex: 1, marginBottom: 0 }}
                    format={(p) => `${n} 位 (${p}%)`}
                  />
                </div>
              ))}
          <Paragraph type="secondary" style={{ fontSize: 12, marginTop: 12, marginBottom: 0 }}>
            合計：{totalDept} 位
          </Paragraph>
        </Card>

        <Card
          title="近期操作紀錄"
          loading={logsLoading}
          extra={<Text type="secondary" style={{ fontSize: 12 }}>最近 10 筆</Text>}
        >
          <List<AuditLog>
            dataSource={logs ?? []}
            renderItem={(log) => (
              <List.Item>
                <Space style={{ width: '100%', justifyContent: 'space-between' }} align="start">
                  <Space direction="vertical" size={2} style={{ minWidth: 0 }}>
                    <Space size={6}>
                      <Text strong>{log.actor}</Text>
                      <Text>{log.action}</Text>
                      <Text type="secondary" style={{ fontSize: 12 }}>
                        {log.target !== '—' && `→ ${log.target}`}
                      </Text>
                    </Space>
                    <Text type="secondary" style={{ fontSize: 12 }}>
                      {log.ts}
                    </Text>
                  </Space>
                  <StatusTag variant={log.status} />
                </Space>
              </List.Item>
            )}
          />
        </Card>
      </div>
    </>
  );
}
