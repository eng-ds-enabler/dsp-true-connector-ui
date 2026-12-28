import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialogRef } from '@angular/material/dialog';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ArtifactDialogComponent } from './artifact-dialog.component';

function createMockDragEvent(files: File[] = []): DragEvent {
  const dataTransfer = new DataTransfer();
  files.forEach((file) => dataTransfer.items.add(file));
  return {
    preventDefault: jasmine.createSpy('preventDefault'),
    stopPropagation: jasmine.createSpy('stopPropagation'),
    dataTransfer,
  } as unknown as DragEvent;
}

describe('ArtifactDialogComponent', () => {
  let component: ArtifactDialogComponent;
  let fixture: ComponentFixture<ArtifactDialogComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<ArtifactDialogComponent>>;

  async function setupComponent() {
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);

    await TestBed.configureTestingModule({
      imports: [ArtifactDialogComponent, NoopAnimationsModule],
      providers: [{ provide: MatDialogRef, useValue: mockDialogRef }],
    }).compileComponents();

    fixture = TestBed.createComponent(ArtifactDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await setupComponent();
  });

  it('should only present file upload controls', () => {
    expect(
      fixture.nativeElement.querySelector('input[type="file"]')
    ).toBeTruthy();
    expect(fixture.nativeElement.textContent).not.toContain('External URL');
    expect(fixture.nativeElement.textContent).not.toContain(
      'Authorization Type'
    );
  });

  it('onFileSelected should set the selected file', () => {
    const mockFile = new File(['content'], 'test.txt');
    const inputElement = document.createElement('input');
    inputElement.type = 'file';
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(mockFile);
    inputElement.files = dataTransfer.files;

    component.onFileSelected({ target: inputElement } as unknown as Event);

    expect(component.selectedFile).toBe(mockFile);
  });

  it('onDragOver should prevent default and mark the dropzone active', () => {
    const event = createMockDragEvent();

    component.onDragOver(event);

    expect(event.preventDefault).toHaveBeenCalled();
    expect(event.stopPropagation).toHaveBeenCalled();
    expect(component.isDragging).toBeTrue();
  });

  it('onDrop should select the dropped file and clear the dragging state', () => {
    const mockFile = new File(['dropped content'], 'dropped.txt');
    const event = createMockDragEvent([mockFile]);
    component.isDragging = true;

    component.onDrop(event);

    expect(event.preventDefault).toHaveBeenCalled();
    expect(event.stopPropagation).toHaveBeenCalled();
    expect(component.isDragging).toBeFalse();
    expect(component.selectedFile).toBe(mockFile);
  });

  it('onSubmit should close with a FILE artifact when a file is selected', () => {
    const mockFile = new File(['content'], 'artifact.pdf');
    component.selectedFile = mockFile;

    component.onSubmit();

    expect(mockDialogRef.close).toHaveBeenCalledWith({
      artifactType: 'FILE',
      file: mockFile,
    });
  });

  it('onSubmit should not close when no file is selected', () => {
    component.onSubmit();

    expect(mockDialogRef.close).not.toHaveBeenCalled();
  });

  it('onCancel should close without data', () => {
    component.onCancel();

    expect(mockDialogRef.close).toHaveBeenCalledWith();
  });
});
