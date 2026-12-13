import { TestBed } from '@angular/core/testing';
import { Task } from './task';
import { Task as TaskModel } from '../models/task';

describe('Task Service', () => {

    let service: Task;

    const STORAGE_KEY = 'taskflow-pro-angular-tasks';

    const sampleTask: TaskModel = {
        id: 'test-1',
        title: 'Estudar Angular',
        description: 'Concluir a atividade de avaliação',
        priority: 'high',
        status: 'todo'
    };

    beforeEach(() => {
        localStorage.removeItem(STORAGE_KEY);
        TestBed.configureTestingModule({});
        service = TestBed.inject(Task);
    });

    afterEach(() => {
        localStorage.removeItem(STORAGE_KEY);
    });

    it('should create the service', () => {
        expect(service).toBeTruthy();
    });

    it('should create a task', () => {
        const result = service.saveTask(sampleTask);

        expect(result).toEqual({
            success: true,
            action: 'created'
        });

        expect(service.totalTasks()).toBe(1);
        expect(service.todoTasks()).toBe(1);
    });

    it('should edit a task', () => {
        service.saveTask(sampleTask);

        service.saveTask({
            ...sampleTask,
            title: 'Angular concluído'
        });

        expect(service.getTaskById('test-1')?.title)
            .toBe('Angular concluído');
    });

    it('should delete a task', () => {
        service.saveTask(sampleTask);
        service.deleteTask('test-1');

        expect(service.totalTasks()).toBe(0);
    });

    it('should move a task', () => {
        service.saveTask(sampleTask);
        service.moveTask('test-1', 'progress');

        expect(service.todoTasks()).toBe(0);
        expect(service.progressTasks()).toBe(1);
    });

    it('should celebrate all tasks completed', () => {
        service.saveTask(sampleTask);

        const result = service.moveTask(
            'test-1',
            'completed'
        );

        expect(result).toEqual({
            success: true,
            action: 'allCompleted'
        });
    });

    it('should persist tasks in localStorage', () => {
        service.saveTask(sampleTask);

        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) ?? '[]'
        );

        expect(saved).toEqual([sampleTask]);
    });

    it('should search without accents or case sensitivity', () => {
        service.saveTask(sampleTask);

        service.searchTerm.set('AVALIACAO');

        expect(service.filteredTasks().length).toBe(1);
    });

    it('should filter tasks by priority', () => {
        service.saveTask(sampleTask);

        service.priorityFilter.set('low');

        expect(service.filteredTasks().length).toBe(0);
    });

    it('should sort tasks by priority', () => {
        service.saveTask({
            ...sampleTask,
            id: 'test-2',
            priority: 'low'
        });

        service.saveTask(sampleTask);

        expect(service.filteredTasks()[0].priority)
            .toBe('high');
    });
});