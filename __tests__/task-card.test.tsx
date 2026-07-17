import { render } from '@testing-library/react-native';
import { TaskCard } from '@/components/TaskCard';
const user = { id: '1', fullName: 'Test', email: 'test@test.com', role: 'Calisan' as const };
test('görev kartı temel alanları gösterir', () => {
  const screen = render(
    <TaskCard
      onPress={() => {}}
      task={{
        id: '1',
        projectId: 'p',
        projectName: 'Mobil',
        title: 'Test görevi',
        description: '',
        assignee: user,
        createdBy: user,
        dueDate: new Date().toISOString(),
        priority: 'Kritik',
        state: 'Yapilacak',
        checklist: [],
      }}
    />,
  );
  expect(screen.getByText('Test görevi')).toBeTruthy();
  expect(screen.getByText('Kritik')).toBeTruthy();
});
