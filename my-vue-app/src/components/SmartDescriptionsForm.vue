<template>
  <el-form
    :model="form"
    :rules="rules"
    ref="formRef"
    label-position="top"
    v-bind="formProps"
  >
    <el-descriptions :title="title" :column="column" border>
      <el-descriptions-item
        v-for="field in filledSchema"
        :key="field.prop"
        :label="field.label"
        :span="2"
      >
        <el-form-item :prop="field.prop">
          <component
            :is="getComponent(field.type)"
            v-model="form[field.prop]"
            v-bind="field.attrs || {}"
          >
            <template
              v-if="field.type === 'select'"
              v-for="opt in field.options"
              :key="'select-' + opt.value"
            >
              <el-option :label="opt.label" :value="opt.value" />
            </template>
            <template
              v-else-if="field.type === 'radio'"
              v-for="opt in field.options"
              :key="'radio-' + opt.value"
            >
              <el-radio :label="opt.value">{{ opt.label }}</el-radio>
            </template>
            <template
              v-else-if="field.type === 'checkbox'"
              v-for="opt in field.options"
              :key="'checkbox-' + opt.value"
            >
              <el-checkbox :label="opt.value">{{ opt.label }}</el-checkbox>
            </template>
          </component>
        </el-form-item>
      </el-descriptions-item>
    </el-descriptions>
  </el-form>
</template>

<script setup>
  import { ref, reactive, watch, computed } from 'vue'
  import {
    ElInput,
    ElInputNumber,
    ElSelect,
    ElOption,
    ElRadioGroup,
    ElRadio,
    ElCheckboxGroup,
    ElCheckbox,
    ElDatePicker,
    ElSwitch,
  } from 'element-plus'

  const props = defineProps({
    modelValue: Object,
    schema: Array, // [{ prop, label, type, options?, attrs? }]
    rules: Object,
    title: String,
    column: {
      type: Number,
      default: 1,
    },
    formProps: Object,
    showSubmit: {
      type: Boolean,
      default: true,
    },
  })
  const filledSchema = computed(() => {
    if (!props.schema || !Array.isArray(props.schema)) return []
    const totalSpan = props.schema.reduce(
      (sum, item) => sum + (item.span || 1),
      0
    )
    const fillCount = props.column - (totalSpan % props.column || props.column)
    if (fillCount === props.column) return props.schema
    return [
      ...props.schema,
      {
        prop: `__empty_${Date.now()}`,
        label: '',
        type: 'empty',
        span: fillCount,
      },
    ]
  })

  const emit = defineEmits(['update:modelValue', 'submit'])

  const formRef = ref(null)
  const form = reactive({})

  watch(
    () => props.modelValue,
    (val) => {
      Object.assign(form, val || {})
    },
    { immediate: true, deep: true }
  )

  watch(
    form,
    (val) => {
      emit('update:modelValue', val)
    },
    { deep: true }
  )

  function getComponent(type) {
    const map = {
      input: ElInput,
      number: ElInputNumber,
      select: ElSelect,
      radio: ElRadioGroup,
      checkbox: ElCheckboxGroup,
      date: ElDatePicker,
      switch: ElSwitch,
    }
    return map[type] || ElInput
  }
</script>

<style>
  .el-descriptions {
    padding: 0 !important;
  }
  .el-form-item {
    margin-bottom: 0;
  }
  .el-descriptions__cell:nth-child(even) {
    padding: 0 !important;
  }
  .el-descriptions__cell:nth-child(odd) {
    padding-top: 0 !important;
    padding-bottom: 0 !important;
  }
  .el-input__wrapper,
  .el-textarea__inner,
  .el-input-number__wrapper,
  .el-select__wrapper,
  .el-date-editor,
  .el-radio-group,
  .el-checkbox-group,
  .el-switch__core {
    box-shadow: none !important;
  }

  /* .el-form-item :deep(.el-input__wrapper.is-focus),
  .el-form-item :deep(.el-input-number__wrapper.is-active),
  .el-form-item :deep(.el-select__wrapper.is-focused),
  .el-form-item :deep(.el-date-editor.is-active),
  .el-form-item :deep(.el-switch__core:focus),
  .el-form-item :deep(.el-textarea__inner:focus) {
    border: 1px solid #409eff !important;
    box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2) !important;
    background-color: white !important;
  } */
  .el-descriptions__body .el-descriptions__row {
    display: flex !important;
    flex-wrap: nowrap !important;
  }
  .el-descriptions__body .el-descriptions__cell {
    flex-grow: 0 !important;
  }
</style>
