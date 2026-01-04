import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../shared/models/todo';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {

  constructor(
    private _snackBar : MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  isInEditMode : boolean = false;
  editItd !: string;

  @ViewChild ('todoItem') todoItem !: ElementRef;

  todoArr : Array<Itodo> = [
    {
      todoItem : 'Node.js',
      todoId : '2'
    },
     {
      todoItem : 'Next.js',
      todoId : '3'
    },
     {
      todoItem : '.Net',
      todoId : '4'
    },
     {
      todoItem : 'Vue',
      todoId : '5'
    },
     {
      todoItem : 'React',
      todoId : '6'
    },
  ]

  trackbyid (index : number,todo : Itodo){
    return todo.todoId
  }

  onAdd() {
    if(this.todoItem.nativeElement.value.length > 0){
      let obj = {
        todoItem : this.todoItem.nativeElement.value,
        todoId : Date.now().toString()
      }

      this.todoArr.push(obj);

      this.todoItem.nativeElement.value = '';

      this._snackBar.open(`The TodoItem is added successfully !!!`,"Close",{
        horizontalPosition : 'left',
        verticalPosition : 'top',
        duration : 3000
      })
    }
  }

  onRemove(id : string){
    let getIndex = this.todoArr.findIndex(t => t.todoId === id);
    this.todoArr.splice(getIndex,1);
    
    this._snackBar.open(`The todoItem with id ${id} is removed successfully !!!`,
      'Close',
      {
        horizontalPosition : 'left',
        verticalPosition : 'top',
        duration : 3000
      }
    )
  }

  onEdit(todo : Itodo) {
    this.editItd = todo.todoId;

    this.todoItem.nativeElement.value = todo.todoItem;

    this.isInEditMode = true;
  }

  onUpdate() {
    let obj : Itodo = {
      todoItem : this.todoItem.nativeElement.value,
      todoId : this.editItd
    }

    let getIndex = this.todoArr.findIndex(t => t.todoId === this.editItd);
    this.todoArr[getIndex] = obj;

    this._snackBar.open(`The todoItem is updated successfully!!!`,
      'Close',
      {
        horizontalPosition : 'left',
        verticalPosition : 'top',
        duration : 3000
      }
    )
  }




}
