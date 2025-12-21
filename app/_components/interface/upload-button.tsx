"use client";

import { useState } from 'react';

import { useMutation } from 'convex/react';
import { Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { api } from '@/convex/_generated/api';

import {
  useOrganization,
  useUser,
} from '@clerk/nextjs';
import { zodResolver } from '@hookform/resolvers/zod';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ToastMessage } from '@/components/ui/sonner';
import { fileTypesMap } from '@/convex/schema';

const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB limit to prevent storage abuse
const ALLOWED_FILE_TYPES = [
  "image/png",
  "image/jpg",
  "image/jpeg",
  "image/svg+xml",
  "application/pdf",
  "text/csv",
  "text/markdown",
] as const;

const formSchema = z.object({
  title: z.string().min(1).max(200),
  file: z
    .custom<FileList>((val) => val instanceof FileList, "Required")
    .refine((files) => files.length > 0, "Required")
    .refine(
      (files) => files[0]?.size <= MAX_FILE_SIZE,
      "File too large (max 10MB)"
    )
    .refine(
      (files) => ALLOWED_FILE_TYPES.includes(files[0]?.type as typeof ALLOWED_FILE_TYPES[number]),
      "Unsupported file type"
    ),
});

export function UploadButton() {
  // const { toast } = useToast();
  const [isFileDialogOpen, setIsFileDialogOpen] = useState(false);
  const organization = useOrganization();
  const user = useUser();

  const generateUploadUrl = useMutation(api.mutations.files.generateUploadUrl);
  const createFile = useMutation(api.mutations.files.createFile);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      file: undefined,
    },
  });

  const fileRef = form.register("file");

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!orgId) return; // orgId must exist for uploadse

    const postUrl = await generateUploadUrl();

    const fileType = values.file[0].type;
    const mappedType = fileTypesMap[fileType];

    if (!mappedType) {
      toast.error(
        <ToastMessage
          title="Unsupported File Type"
          description="Please upload a supported file format"
        />
      );
      return;
    }

    const result = await fetch(postUrl, {
      method: "POST",
      headers: { "Content-Type": fileType },
      body: values.file[0],
    });
    const { storageId } = await result.json();

    try {
      await createFile({
        name: values.title,
        fileId: storageId,
        orgId,
        type: mappedType,
      });

      form.reset();

      setIsFileDialogOpen(false);

      toast.success(
        <ToastMessage
          title="File Uploaded"
          description="Your file is now visible to your organization"
        />
      );
    } catch (err) {
      toast.error(
        <ToastMessage
          title="Upload Failed"
          description="There was an error uploading your file"
        />
      );
    }
  }

  let orgId: string | undefined = undefined;
  if (organization.isLoaded && user.isLoaded) {
    orgId = organization.organization?.id ?? user.user?.id;
  }

  return (
    <Dialog
      open={isFileDialogOpen}
      onOpenChange={(isOpen) => {
        setIsFileDialogOpen(isOpen);
        form.reset();
      }}
    >
      <DialogTrigger asChild>
        <Button variant="secondary">Upload File</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="mb-8">Upload your File Here</DialogTitle>
          <DialogDescription>
            {organization.organization?.id ? <p className="p-2 rounded-sm bg-yellow-100"><span className="font-bold">NOTE:</span> This file will be accessible by everyone in your organization</p> : <p className="p-2 rounded-sm bg-yellow-100"><span className="font-bold">NOTE:</span> This file will only be visible to your personally.</p>}
          </DialogDescription>
        </DialogHeader>
        <div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">Title</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Your title" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="file"
                render={() => (
                  <FormItem>
                    <FormLabel className='sr-only'>File</FormLabel>
                    <FormControl>
                      <Input type="file" {...fileRef} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className='flex justify-end items-center gap-4'>
                <DialogClose asChild>
                  <Button type="button" variant="secondary">Cancel</Button>
                </DialogClose>
                <Button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="flex gap-1"
                >
                  {form.formState.isSubmitting && (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  )}
                  Submit
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </DialogContent>
    </Dialog>
  );
}
