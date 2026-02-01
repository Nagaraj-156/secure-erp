import React, { useState } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useAuth } from '@/contexts/AuthContext';
import { 
  Lock, 
  Search, 
  Filter, 
  Download, 
  ChevronDown,
  Shield,
  Edit2,
  Eye,
  Trash2,
  CheckCircle2,
  MoreHorizontal
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface AcademicRecord {
  id: string;
  studentId: string;
  studentName: string;
  semester: string;
  course: string;
  marks: number;
  grade: string;
  status: 'encrypted' | 'processing';
  lastAccessed: string;
}

const mockRecords: AcademicRecord[] = [
  { id: '1', studentId: 'STU-2024-001', studentName: 'Arjun Patel', semester: 'Monsoon 2024', course: 'Data Structures', marks: 92, grade: 'A', status: 'encrypted', lastAccessed: '2024-01-15' },
  { id: '2', studentId: 'STU-2024-002', studentName: 'Sneha Reddy', semester: 'Monsoon 2024', course: 'Algorithms', marks: 88, grade: 'B+', status: 'encrypted', lastAccessed: '2024-01-14' },
  { id: '3', studentId: 'STU-2024-003', studentName: 'Vikram Singh', semester: 'Monsoon 2024', course: 'Database Systems', marks: 95, grade: 'A+', status: 'encrypted', lastAccessed: '2024-01-15' },
  { id: '4', studentId: 'STU-2024-004', studentName: 'Ananya Gupta', semester: 'Monsoon 2024', course: 'Computer Networks', marks: 78, grade: 'B', status: 'encrypted', lastAccessed: '2024-01-13' },
  { id: '5', studentId: 'STU-2024-005', studentName: 'Rahul Verma', semester: 'Monsoon 2024', course: 'Operating Systems', marks: 85, grade: 'B+', status: 'encrypted', lastAccessed: '2024-01-15' },
  { id: '6', studentId: 'STU-2024-006', studentName: 'Priyanka Nair', semester: 'Monsoon 2024', course: 'Software Engineering', marks: 91, grade: 'A', status: 'encrypted', lastAccessed: '2024-01-14' },
  { id: '7', studentId: 'STU-2024-007', studentName: 'Aditya Joshi', semester: 'Monsoon 2024', course: 'Machine Learning', marks: 89, grade: 'B+', status: 'encrypted', lastAccessed: '2024-01-12' },
  { id: '8', studentId: 'STU-2024-008', studentName: 'Kavitha Menon', semester: 'Monsoon 2024', course: 'Cybersecurity', marks: 94, grade: 'A', status: 'encrypted', lastAccessed: '2024-01-15' },
];

export default function AcademicRecords() {
  const { user, hasPermission } = useAuth();
  const [records, setRecords] = useState(mockRecords);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingRecord, setEditingRecord] = useState<AcademicRecord | null>(null);
  const [editMarks, setEditMarks] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const canEdit = hasPermission(['admin', 'faculty']);
  const canDelete = hasPermission(['admin']);

  const filteredRecords = records.filter(record => 
    record.studentName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    record.course.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (record: AcademicRecord) => {
    setEditingRecord(record);
    setEditMarks(record.marks.toString());
    setIsDialogOpen(true);
  };

  const handleSaveEdit = () => {
    if (editingRecord && editMarks) {
      const newMarks = parseInt(editMarks);
      let grade = 'F';
      if (newMarks >= 90) grade = 'A';
      else if (newMarks >= 85) grade = 'B+';
      else if (newMarks >= 80) grade = 'B';
      else if (newMarks >= 75) grade = 'C+';
      else if (newMarks >= 70) grade = 'C';
      else if (newMarks >= 60) grade = 'D';

      setRecords(prev => prev.map(r => 
        r.id === editingRecord.id 
          ? { ...r, marks: newMarks, grade }
          : r
      ));
      setIsDialogOpen(false);
      setEditingRecord(null);
    }
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return 'text-accent';
    if (grade.startsWith('B')) return 'text-primary';
    if (grade.startsWith('C')) return 'text-amber-400';
    return 'text-destructive';
  };

  return (
    <DashboardLayout 
      title="Academic Records" 
      subtitle="View and manage encrypted student records"
    >
      <div className="space-y-6 animate-fade-in">
        {/* Header Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass-card p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <Shield className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{records.length}</p>
              <p className="text-sm text-muted-foreground">Total Records</p>
            </div>
          </div>
          <div className="glass-card p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
              <Lock className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold">100%</p>
              <p className="text-sm text-muted-foreground">Encrypted</p>
            </div>
          </div>
          <div className="glass-card p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">AES-256</p>
              <p className="text-sm text-muted-foreground">Encryption Standard</p>
            </div>
          </div>
        </div>

        {/* Table Controls */}
        <div className="glass-card p-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="flex flex-1 gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, ID, or course..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-secondary/50 border-transparent"
                />
              </div>
              <Button variant="outline" className="gap-2">
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Filter</span>
              </Button>
            </div>
            {canEdit && (
              <Button className="gap-2 bg-gradient-to-r from-primary to-primary/80">
                <Download className="w-4 h-4" />
                Export
              </Button>
            )}
          </div>
        </div>

        {/* Data Table */}
        <div className="glass-card overflow-hidden">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-muted-foreground">Student ID</TableHead>
                  <TableHead className="text-muted-foreground">Name</TableHead>
                  <TableHead className="text-muted-foreground">Semester</TableHead>
                  <TableHead className="text-muted-foreground">Course</TableHead>
                  <TableHead className="text-muted-foreground text-center">Marks</TableHead>
                  <TableHead className="text-muted-foreground text-center">Grade</TableHead>
                  <TableHead className="text-muted-foreground">Status</TableHead>
                  {canEdit && <TableHead className="text-muted-foreground text-right">Actions</TableHead>}
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRecords.map((record, index) => (
                  <TableRow 
                    key={record.id}
                    className="border-border hover:bg-secondary/30 data-row-encrypted animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <TableCell className="font-mono text-sm">{record.studentId}</TableCell>
                    <TableCell className="font-medium">{record.studentName}</TableCell>
                    <TableCell className="text-muted-foreground">{record.semester}</TableCell>
                    <TableCell>{record.course}</TableCell>
                    <TableCell className="text-center font-semibold">{record.marks}</TableCell>
                    <TableCell className={cn("text-center font-bold", getGradeColor(record.grade))}>
                      {record.grade}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Lock className="w-3.5 h-3.5 text-accent" />
                        <span className="text-xs text-accent font-medium">Encrypted</span>
                      </div>
                    </TableCell>
                    {canEdit && (
                      <TableCell className="text-right">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem className="gap-2" onClick={() => handleEdit(record)}>
                              <Eye className="w-4 h-4" />
                              View Details
                            </DropdownMenuItem>
                            {canEdit && (
                              <DropdownMenuItem className="gap-2" onClick={() => handleEdit(record)}>
                                <Edit2 className="w-4 h-4" />
                                Edit Marks
                              </DropdownMenuItem>
                            )}
                            {canDelete && (
                              <DropdownMenuItem className="gap-2 text-destructive focus:text-destructive">
                                <Trash2 className="w-4 h-4" />
                                Delete
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          {/* Pagination Info */}
          <div className="p-4 border-t border-border flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {filteredRecords.length} of {records.length} records
            </p>
            <div className="flex items-center gap-2 text-sm text-accent">
              <Lock className="w-4 h-4" />
              All data encrypted at rest with AES-256
            </div>
          </div>
        </div>

        {/* Edit Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="bg-card border-border">
            <DialogHeader>
              <DialogTitle>Edit Academic Record</DialogTitle>
              <DialogDescription>
                Update marks for {editingRecord?.studentName}. Changes are encrypted and logged.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-muted-foreground">Student ID</Label>
                  <p className="font-mono mt-1">{editingRecord?.studentId}</p>
                </div>
                <div>
                  <Label className="text-muted-foreground">Course</Label>
                  <p className="mt-1">{editingRecord?.course}</p>
                </div>
              </div>
              <div>
                <Label htmlFor="marks">Marks (0-100)</Label>
                <Input
                  id="marks"
                  type="number"
                  min="0"
                  max="100"
                  value={editMarks}
                  onChange={(e) => setEditMarks(e.target.value)}
                  className="mt-1 bg-secondary/50"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleSaveEdit} className="bg-gradient-to-r from-primary to-primary/80">
                Save Changes
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
