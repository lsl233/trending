// 定时任务调度器
import cron from 'node-cron'
import { config } from '../config'

type Task = () => Promise<void>

const tasks: Task[] = []

export function addTask(task: Task): void {
  tasks.push(task)
}

let scheduledTask: cron.ScheduledTask | null = null

export function startScheduler(): void {
  if (scheduledTask) {
    throw new Error('Scheduler already started')
  }

  scheduledTask = cron.schedule(config.crawler.interval, async () => {
    console.log(`[${new Date().toISOString()}] Running scheduled tasks...`)
    for (const task of tasks) {
      try {
        await task()
      } catch (error) {
        console.error('Task failed:', error)
      }
    }
  })

  console.log(`Scheduler started with interval: ${config.crawler.interval}`)
}

export function stopScheduler(): void {
  if (scheduledTask) {
    scheduledTask.stop()
    scheduledTask = null
  }
}
