// artifact-dialog.component.ts
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-artifact-dialog',
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './artifact-dialog.component.html',
  styleUrls: ['./artifact-dialog.component.css'],
})
export class ArtifactDialogComponent {
  selectedFile: File | undefined;
  isDragging: boolean = false;

  constructor(public dialogRef: MatDialogRef<ArtifactDialogComponent>) {}

  /**
   * Handles the file selection event when a file is selected from the file input.
   * Sets the selected file to the component state.
   * @param event The change event from the file input.
   */
  onFileSelected(event: Event): void {
    const inputElement = event.target as HTMLInputElement;
    if (inputElement.files && inputElement.files.length > 0) {
      this.selectedFile = inputElement.files[0];
    }
  }

  /**
   * Handles the drag over event when a file is dragged over the dialog.
   * Prevents default behavior and sets the dragging state to true.
   * @param event The drag event.
   */
  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = true;
  }

  /**
   * Handles a file being dragged away from the dropzone.
   * Prevents default behavior and clears the dragging state.
   * @param event The drag event.
   */
  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;
  }

  /**
   * Handles the drop event when a file is dragged and dropped into the dialog.
   * Prevents default behavior and sets the selected file.
   * @param event The drag event containing the dropped file.
   */
  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragging = false;

    if (event.dataTransfer && event.dataTransfer.files.length > 0) {
      this.selectedFile = event.dataTransfer.files[0];
    }
  }

  /** Closes the dialog with the selected file artifact. */
  onSubmit(): void {
    if (this.selectedFile) {
      this.dialogRef.close({
        artifactType: 'FILE',
        file: this.selectedFile,
      });
    }
  }

  /** Closes the dialog without saving. */
  onCancel(): void {
    this.dialogRef.close();
  }
}
