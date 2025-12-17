import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CardComponent } from "../../shared/card/card.component";
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.service';

interface Task
{
  id:string;
  userId:string;
  title:string;
  summary:string;
  dueDate:string;


}

@Component({
  selector: 'app-task',
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {

  @Input({required:true}) task!: Task;

 // @Output() complete=new EventEmitter<string>();
  private tasksService=inject(TasksService);

  onCompleteTask()
  {
    // this.complete.emit(this.task.id);
    this.tasksService.removeTask(this.task.id);
  }
}
