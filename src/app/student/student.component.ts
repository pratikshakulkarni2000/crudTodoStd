import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istd } from '../shared/models/std';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss'],
})
export class StudentComponent implements OnInit {
  constructor(private _snackBar: MatSnackBar, private _dialog: MatDialog) {}

  isInEditMode: boolean = false;
  editId!: number;

  @ViewChild('fname') fname!: ElementRef;
  @ViewChild('lname') lname!: ElementRef;
  @ViewChild('email') email!: ElementRef;
  @ViewChild('contact') contact!: ElementRef;
  @ViewChild('stdId') stdId!: ElementRef;

  ngOnInit(): void {}

  stdArr: Array<Istd> = [
    {
      fname: 'Jhon',
      lname: 'Doe',
      email: 'jhond@gmail.com',
      contact: 123456789,
      stdId: 1,
    },
    {
      fname: 'MAy',
      lname: 'Doe',
      email: 'mayd@gmail.com',
      contact: 9754321354,
      stdId: 2,
    },
    {
      fname: 'July',
      lname: 'Doe',
      email: 'julyd@gmail.com',
      contact: 6558856789,
      stdId: 3,
    },
    {
      fname: 'Alexa',
      lname: 'Doe',
      email: 'alexa@gmail.com',
      contact: 5780900567,
      stdId: 4,
    },
  ];

  trackById(index: number, std: Istd) {
    return std.fname;
  }

  onAdd() {
    if (this.fname.nativeElement.value) {
      let obj = {
        fname: this.fname.nativeElement.value,
        lname: this.lname.nativeElement.value,
        email: this.email.nativeElement.value,
        contact: this.email.nativeElement.value,
        stdId: this.stdId.nativeElement.value,
      };
      this.stdArr.push(obj);
      this.fname.nativeElement.value = '';
      this.lname.nativeElement.value = '';
      this.email.nativeElement.value = '';
      this.contact.nativeElement.value = '';
      this.stdId.nativeElement.value = '';

      this._snackBar.open(`The student added successfully!!!`, 'Close', {
        horizontalPosition: 'left',
        verticalPosition: 'top',
        duration: 3000,
      });
    }
  }

  onEdit(std: Istd) {
    this.editId = std.stdId;

    this.fname.nativeElement.value = std.fname;
    this.lname.nativeElement.value = std.lname;
    this.email.nativeElement.value = std.email;
    this.contact.nativeElement.value = std.contact;
    this.stdId.nativeElement.value = std.stdId;

    this.isInEditMode = true;
  }

  onRemove(id: number) {
    let matConfig = new MatDialogConfig();
    matConfig.disableClose = true;
    matConfig.width = '500px';

    let matDialogRef = this._dialog.open(GetconfirmComponent, matConfig);
    matDialogRef.afterClosed().subscribe((res) => {
      if (res) {
        let getIndex = this.stdArr.findIndex((s) => s.stdId === id);
        this.stdArr.splice(getIndex, 1);

        this._snackBar.open(`The student removed successfully !!!`, 'Close', {
          horizontalPosition: 'left',
          verticalPosition: 'top',
          duration: 3000,
        });
      }
    });
  }

  onUpdate() {
    let obj: Istd = {
      fname: this.fname.nativeElement.value,
      lname: this.lname.nativeElement.value,
      email: this.email.nativeElement.value,
      contact: this.email.nativeElement.value,
      stdId: this.editId,
    };

    let getIndex = this.stdArr.findIndex((s) => s.stdId === this.editId);
    this.stdArr[getIndex] = obj;

    this.fname.nativeElement.value = '';
    this.lname.nativeElement.value = '';
    this.email.nativeElement.value = '';
    this.contact.nativeElement.value = '';
    this.stdId.nativeElement.value = '';

    this.isInEditMode = false;
  }
}
